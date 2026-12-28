import { demo, coverHref } from './demo.mjs';

// Only this module creates HTML. Treat every JSON field as plain text.
function text(value) {
  if (typeof value !== 'string' || !value.trim()) throw Error('필수 텍스트가 비어 있습니다.');
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function link(value) {
  if (typeof value !== 'string') throw Error('링크 주소를 확인하세요.');
  if (!/^(https?:\/\/|mailto:)/i.test(value)) throw Error('링크는 웹 주소나 mailto 주소를 사용하세요.');
  return text(new URL(value).href);
}

function sections(items) {
  if (!Array.isArray(items) || !items.length) throw Error('본문에 한 절 이상 필요합니다.');
  return items.map(({ heading, body, code, quote }, i) => `
    <section class="s-section" id="section-${i+1}">
      <h2>${text(heading)}</h2>
      <div>${text(body).split(/\n\n+/).map(p => `<p>${p}</p>`).join('\n')}
        ${quote ? `<blockquote>${text(quote)}</blockquote>` : ''}
        ${code ? `<pre tabindex="0"><code>${text(code)}</code></pre>` : ''}
      </div>
    </section>`).join('');
}

export function render(kind, data, home, media, brandFile) {
  const pages = new Map();
  const brand = text(data.brand);
  if (data.demo !== undefined && typeof data.demo !== 'boolean') throw Error('demo에는 true 또는 false를 사용하세요.');
  const blog = kind === 'blog';
  const hasDemo = !blog && data.demo === true;
  const figure = item => item.image ? `<figure><img src="${media(item.image, item.alt)}" alt="${text(item.alt)}">
    ${item.caption ? `<figcaption>${text(item.caption)}</figcaption>` : ''}</figure>` : '';

  function page(file, title, description, content) {
    pages.set(file, `<!doctype html>
<html lang="ko" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${text(title).replace(/\s+/g, ' ')} · ${brand}</title>
  <meta name="description" content="${text(description)}">
  <link rel="stylesheet" href="assets/tokens.css">
  <link rel="stylesheet" href="assets/ui.css">
  <link rel="stylesheet" href="assets/${brandFile}">
  <script defer src="assets/reader.js"></script>
</head>
<body class="s-site s-${kind}" id="top">
  <a href="#main" class="s-skip">본문으로 건너뛰기</a>
  <header class="s-frame s-head">
    <a class="s-logo" href="${home}">${brand}</a>
    <nav aria-label="주요 메뉴">
      ${blog ? `<a href="${home}#archive">전체 글</a>` : '<a href="#details">상세 안내</a>'}
      ${data.contact ? `<a href="${link(data.contact)}">문의</a>` : ''}
      <button type="button" data-mode hidden>어둡게</button>
    </nav>
  </header>
  <main class="s-frame" id="main">${content}</main>
  <footer class="s-frame s-end"><a href="${home}">${brand}</a><a href="#top">맨 위로 ↑</a></footer>
</body>
</html>
`.replace(/^[ \t]+$/gm, ''));
  }

  if (!blog) {
    const download = hasDemo && !data.action?.href;
    const href = data.action?.href || '#details';
    if (!hasDemo && href === '#demo') throw Error('demo가 없는 페이지입니다.');
    const target = ['#details', '#demo'].includes(href) ? href : link(href);
    const visual = hasDemo ? demo : figure(data);
    page(home, data.title, data.summary, `
    <div class="s-hero${visual ? '' : ' s-plain'}">
      <div class="s-pitch">
        ${data.label ? `<p class="s-meta">${text(data.label)}</p>` : ''}
        <h1>${text(data.title)}</h1>
        <p class="s-lede">${text(data.summary)}</p>
        <a class="i-button i-button--primary" href="${download ? coverHref() : target}"${download ? ' download="cover.svg"' : ''}>${text(data.action?.label || '자세히 보기')} <span aria-hidden="true">→</span></a>
      </div>
      ${visual}
    </div>
    <div class="s-notes" id="details">${sections(data.sections)}</div>`);
    return pages;
  }

  if (!Array.isArray(data.posts) || !data.posts.length) throw Error('게시할 글을 한 편 이상 넣어 주세요.');
  const posts = data.posts.map(post => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug)) throw Error('slug는 소문자·숫자·하이픈만 사용합니다.');
    if (!/^\d{4}-\d\d-\d\d$/.test(post.date) || new Date(post.date).toISOString().slice(0,10) !== post.date) throw Error('날짜는 YYYY-MM-DD 형식으로 씁니다.');
    return { ...post, url: 'post-' + post.slug + '.html' };
  }).sort((a,b) => b.date.localeCompare(a.date));
  if (new Set(posts.map(post => post.url)).size !== posts.length) throw Error('글 주소가 중복됩니다.');
  const meta = post => `<div class="s-meta"><time datetime="${post.date}">${post.date.replaceAll('-', '. ')}</time> <span>${text(post.category)}</span></div>`;
  const rows = posts.map(post => `
      <article class="s-entry">
        <div>${meta(post)}
          <h2><a href="${post.url}">${text(post.title)}</a></h2>
          <p>${text(post.summary)}</p>
        </div>
        ${figure(post)}
      </article>`).join('');
  page(home, data.title, data.summary, `
    <header class="s-intro" id="archive">
      <div><h1>${text(data.title)}</h1><p class="s-lede">${text(data.summary)}</p></div>
      <search hidden><label>글 검색<input class="i-input" type="search" placeholder="제목, 분류, 요약"></label></search>
    </header>
    <section aria-label="전체 글">
      <p class="s-result" role="status"></p>
      <button class="i-button" data-reset hidden>검색 지우기</button>
      <div class="s-index">${rows}</div>
    </section>`);
  posts.forEach((post,i) => {
    const sibling = posts[i+1] || posts[i-1];
    const contents = sections(post.sections);
    page(post.url, post.title, post.summary, `
    <article class="s-story">
      <header>
        ${meta(post)}
        <h1>${text(post.title)}</h1>
        <p class="s-lede">${text(post.summary)}</p>
        <div class="s-byline">${text(post.author || data.author)} <button data-size hidden aria-pressed="false">글자 확대</button></div>
      </header>
      ${figure(post)}
      ${post.sections.length > 1 ? `<details><summary>이 글의 순서</summary><ol>${post.sections.map((part,j)=>`<li><a href="#section-${j+1}">${text(part.heading)}</a></li>`).join('')}</ol></details>` : ''}
      ${contents}
      <nav class="s-more" aria-label="다른 글"><a href="${home}#archive">← 전체 글</a>
        ${sibling ? `<a href="${sibling.url}">${text(sibling.title)} →</a>` : ''}
      </nav>
    </article>`);
  });
  return pages;
}
