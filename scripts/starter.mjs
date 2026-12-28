import fs from 'node:fs';
import path from 'node:path';
import { root, readCatalog, readDesign, tokenCss } from './library.mjs';
import { brandCss } from '../starters/theme.mjs';
import { render } from '../starters/layout.mjs';

const [mode, destination, source] = process.argv.slice(2);
const entry = readCatalog().styles.find(style => style.id === 'ivory-grid');
const kit = path.join(root, 'starters');
const examples = mode === '--examples';

function build(kind) {
  const input = source ? path.resolve(source) : path.join(kit, kind + '.json');
  const content = JSON.parse(fs.readFileSync(input, 'utf8'));
  const files = new Map();
  const media = (file, alt) => {
    if (!/^[a-zA-Z0-9_-]+\.(png|jpe?g|webp|avif|svg)$/i.test(file)) throw Error('이미지는 JSON 옆에 영문 파일명으로 두세요.');
    if (!alt?.trim()) throw Error('이미지에 alt 설명을 넣어 주세요.');
    const name = 'assets/' + kind + '-' + file;
    files.set(name, fs.readFileSync(path.join(path.dirname(input), file)));
    return name;
  };
  const home = examples ? (kind === 'blog' ? 'journal.html' : 'landing.html') : 'index.html';
  const pages = render(kind, content, home, media, examples ? kind + '-brand.css' : 'brand.css');
  for (const [file, html] of pages) files.set(file, html);
  files.set('assets/reader.js', fs.readFileSync(path.join(kit, 'reader.js')));
  const css = fs.readFileSync(path.join(kit, 'brand.css'), 'utf8');
  files.set(examples ? 'assets/' + kind + '-brand.css' : 'assets/brand.css', css + brandCss(content.theme));
  if (kind === 'landing' && content.demo === true) {
    files.set('assets/cover.svg', fs.readFileSync(path.join(kit, 'cover.svg')));
  }
  if (!examples) {
    const { design, dark, darkEffects } = readDesign(entry);
    files.set('assets/tokens.css', tokenCss(entry, design, dark, darkEffects));
    files.set('assets/ui.css', fs.readFileSync(path.join(root, 'styles', entry.id, 'components.css')));
  }
  return files;
}

try {
  if ((examples && destination) || process.argv.length > 5 ||
      (!examples && (!['landing', 'blog'].includes(mode) || !destination))) {
    throw Error('npm run starter -- landing|blog 새폴더 [콘텐츠.json]');
  }
  const out = examples ? path.join(root, entry.example) : path.resolve(destination);
  const files = examples ? new Map([...build('landing'), ...build('blog')]) : build(mode);
  if (!examples) {
    if (fs.existsSync(out)) throw Error('기존 경로는 덮어쓰지 않습니다. 새 폴더를 지정해 주세요.');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.mkdirSync(out);
    fs.mkdirSync(path.join(out, 'assets'));
  }
  for (const [file, data] of files) fs.writeFileSync(path.join(out, file), data, { flag: examples ? 'w' : 'wx' });
  console.log(entry.name, mode, '→', out);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
