import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { root } from '../scripts/library.mjs';

const read = file => fs.readFileSync(file, 'utf8');
const fixture = kind => JSON.parse(read(path.join(root, 'starters', kind + '.json')));
function project(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'site-test-'));
  t.after(() => fs.rmSync(dir, { recursive:true, force:true }));
  return (kind, name, input) => {
    const out = path.join(dir, name);
    const args = [path.join(root, 'scripts/starter.mjs'), kind, out];
    if (input) {
      const json = path.join(dir, 'data.json');
      fs.writeFileSync(json, JSON.stringify(input));
      args.push(json);
    }
    const result = spawnSync(process.execPath, args, { cwd:dir, encoding:'utf8' });
    return { out, ...result };
  };
}

test('standalone pages have local assets and do not overwrite previous work', t => {
  const run = project(t);
  for (const kind of ['blog', 'landing']) {
    const { out, status, stderr } = run(kind, kind);
    assert.equal(status, 0, stderr);
    const pages = fs.readdirSync(out).filter(file => file.endsWith('.html'));
    assert.equal(pages.length, kind === 'blog' ? 4 : 1);
    for (const file of pages) {
      const html = read(path.join(out,file));
      assert.equal((html.match(/<h1>/g) || []).length, 1);
      assert.doesNotMatch(html, /assets\/site\.css|github\.com|localhost/);
      for (const [,ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
        if (ref.startsWith('data:image/svg+xml;base64,')) continue;
        const [dest, id] = ref.split('#');
        const target = path.join(out, dest || file);
        assert.ok(fs.existsSync(target), ref);
        if (id) assert.ok(read(target).includes(`id="${id}"`), ref);
      }
    }
    fs.writeFileSync(path.join(out,'index.html'),'edited');
    assert.notEqual(run(kind,kind).status, 0);
    assert.equal(read(path.join(out,'index.html')),'edited');
  }
});

test('custom landing can omit all demo material and use a different accent', t => {
  const input = {
    brand:'한글 & UI', title:'<넓은> 화면', summary:'글쓰기 도구',
    action:{ label:'신청', href:'https://example.org/form' },
    sections:[{heading:'설명',body:'첫 문단\n\n둘째 문단'}],
    theme:{light:{accent:'#813322','on-accent':'#ffffff'}}
  };
  const { out, status, stderr } = project(t)('landing', 'plain', input);
  assert.equal(status, 0, stderr);
  const html = read(path.join(out,'index.html'));
  assert.match(html, /&lt;넓은&gt; 화면/);
  assert.match(html, /https:\/\/example.org\/form/);
  assert.match(html, /s-plain/);
  assert.doesNotMatch(html, /demo\.js|cover\.svg|<figure|s-signature/);
  assert.match(read(path.join(out,'assets/brand.css')), /--color-accent: #813322/);
});

test('one post, no artwork and a long title work without placeholder content', t => {
  const blog = fixture('blog');
  blog.posts = [blog.posts.at(-1)];
  blog.posts[0].title = '제목'.repeat(80);
  const { out, status, stderr } = project(t)('blog', 'journal', blog);
  assert.equal(status, 0, stderr);
  const home = read(path.join(out,'index.html'));
  assert.ok(home.includes(blog.posts[0].title));
  assert.doesNotMatch(home, /<figure/);
  const post = read(path.join(out,'post-'+blog.posts[0].slug+'.html'));
  assert.doesNotMatch(post, /href="post-/);
});

test('invalid content fails before creating an output directory', t => {
  const run = project(t);
  const blog = fixture('blog');
  const first = blog.posts.at(-1);
  const landing = fixture('landing');
  for (const [kind, data] of [
    ['blog',{ ...blog, posts:[first,first] }],
    ['blog',{ ...blog, posts:[{ ...first,slug:'../other' }] }],
    ['blog',{ ...blog, posts:[{ ...first,date:'2026-02-31' }] }],
    ['landing',{ ...landing, action:{href:'javascript:alert(1)'} }],
    ['landing',{ ...landing, demo:false, image:'../cover.svg',alt:'표지' }],
    ['landing',{ ...landing, theme:{dark:{accent:'#000000'}} }]
  ]) {
    const { status, out } = run(kind, 'bad', data);
    assert.notEqual(status, 0);
    assert.equal(fs.existsSync(out),false);
  }
});
