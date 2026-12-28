import subprocess
from pathlib import Path
from html import escape
import json

project = Path(__file__).resolve().parent.parent
root = project / 'examples/ivory-grid'
docs = json.loads((root / 'docs.json').read_text())
entry = next(s for s in json.loads((project/'catalog.json').read_text())['styles'] if s['id']=='ivory-grid')
nav = [('index.html','이번 호'),('documents.html','전체 글'),('components.html','컴포넌트'),('carousel.html','카드뉴스')]

def page(file, title, body, active='index.html'):
    links = ''.join(f'<a href="{url}"'+(' aria-current="page"' if url==active else '')+f'><span class="nav-number">0{i+1}</span>{label}</a>' for i,(url,label) in enumerate(nav))
    guides = '<div class="grid-guides" aria-hidden="true">'+'<i></i>'*12+'</div>'
    html = f'''<!doctype html>
<html lang="ko" data-theme="light" data-grid="off"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Ivory Grid. 아이보리·먹색·올리브, 명조 제목과 비대칭 격자를 사용하는 디자인 시스템. 색상·타이포그래피·레이아웃·컴포넌트 예시."><title>{escape(title)} · Ivory Grid</title><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23f5f1e8'/%3E%3Cpath d='M10 4v24M21 4v24M4 11h24M4 21h24' stroke='%2369734d' stroke-width='2'/%3E%3C/svg%3E"><script>try{{document.documentElement.dataset.theme=localStorage.getItem('ivory-grid-theme')==='dark'?'dark':'light';document.documentElement.dataset.grid=localStorage.getItem('ivory-grid-guides')==='on'?'on':'off'}}catch{{}}</script><link rel="stylesheet" href="assets/tokens.css"><link rel="stylesheet" href="assets/ui.css"><link rel="stylesheet" href="assets/site.css"><script src="assets/app.js" defer></script></head>
<body><a class="skip-link" href="#main">본문으로 바로 가기</a><header class="masthead shell{' compact' if file != 'index.html' else ''}"><div class="masthead-top"><a class="brand" href="index.html" aria-label="Ivory Grid 첫 화면">Ivory <span>Grid</span></a><p class="masthead-caption">DESIGN JOURNAL<br>VOL. 01 &nbsp; / &nbsp; COLOUR</p><div class="header-controls"><button class="icon-button" type="button" data-grid-toggle aria-label="격자선 보이기" aria-pressed="false"><span aria-hidden="true">▦</span><span class="control-text">격자선</span></button><button class="icon-button" type="button" data-theme-toggle aria-label="어두운 테마로 전환" aria-pressed="false"><span class="theme-icon" aria-hidden="true">☾</span><span class="i-sr" data-theme-label>어둡게</span></button></div></div><nav class="main-nav" aria-label="주요 메뉴">{links}<span class="nav-edition">IVORY GRID &nbsp; / &nbsp; {entry['version']}</span></nav></header><main class="page shell" id="main">{guides}{body}</main><footer class="site-footer shell"><div class="footer-top"><span class="footer-brand">Ivory Grid.</span><div class="footer-links"><a href="landing.html">랜딩 예제 ↗</a><a href="journal.html">블로그 예제 ↗</a><a href="downloads/DESIGN.md" download="DESIGN.md">디자인 규칙 ↓</a><a href="https://github.com/noir1458/ivory-grid">GitHub 저장소 ↗</a><a href="https://github.com/noir1458/ivory-grid/archive/refs/heads/main.zip">전체 파일 ZIP ↓</a></div></div><div class="footer-bottom"><p>색상·타이포그래피·격자·컴포넌트를 설명하는 디자인 예시.</p><span>IVORY GRID {entry['version']} / TYPE &amp; SPACE</span></div></footer></body></html>'''
    (root/file).write_text(html, encoding='utf-8')

size_toggle = (
    '<button class="i-size" type="button" data-size aria-pressed="false">'
    '<span aria-hidden="true">✓ </span>글자 확대</button>'
)


def section_title(number, title, desc):
    return f'<div class="section-heading"><span class="section-number">{number}</span><h2>{title}</h2><p>{desc}</p></div>'

def intro(kicker, title, desc):
    return f'<header class="page-intro"><div><p class="eyebrow">{kicker}</p><h1>{title}</h1></div><p>{desc}</p></header>'

palette=''.join(f'<button class="swatch" type="button" data-token="{role}" data-label="{label}" aria-label="{label} 색 복사"><span class="swatch-color" style="background:var(--color-{role})"></span><span class="swatch-name">{label}</span><span class="swatch-value">{value}</span></button>' for role,label,value in [('background','아이보리','#F5F1E8'),('paper','종이색','#E8E3D7'),('text','먹색','#24231F'),('accent','올리브','#69734D'),('muted','보조 글자','#666258')])
columns='<span></span>'*12
lead = docs[0]
stories = ''.join(f"""
    <article class="short-story">
      <span class="document-category">{i:02} &nbsp; / &nbsp; {escape(item['kicker'])}</span>
      <h2><a href="{item['file']}">{escape(item['title'])} <span aria-hidden="true">↗</span></a></h2>
      <p>{escape(item['summary'])}</p>
    </article>""" for i,item in enumerate(docs[1:], 2))
page('index.html','이번 호',f"""
<section class="cover">
  <div class="cover-copy">
    <p class="eyebrow">01 &nbsp; / &nbsp; {escape(lead['kicker'])}</p>
    <h1><a href="{lead['file']}">{escape(lead['title'])}</a></h1>
    <p class="standfirst">{escape(lead['summary'])}</p>
    <a class="read" href="{lead['file']}">대표 글 읽기 <span aria-hidden="true">⟶</span></a>
  </div>
  <figure>
    <img src="assets/plate.svg" width="850" height="548" alt="먹색 나뭇가지와 올리브색 언덕을 배경으로 한 아이보리색 아치와 계단">
    <figcaption><i>Fig. 1</i> &nbsp; 종이색 바탕과 올리브 색면에 먹색을 더한 구성</figcaption>
  </figure>
</section>
<section class="secondaries" aria-label="함께 읽을 글">{stories}</section>
<details class="specimens">
<summary>디자인 견본 <span>색상 · 서체 · 격자</span></summary>
<section class="section" aria-labelledby="palette-heading">{section_title('01','색은 적게, 역할은 분명하게.','색상을 누르면 값을 복사합니다.').replace('<h2>','<h2 id="palette-heading">')}<div class="palette">{palette}</div><p class="palette-status" data-palette-status role="status" aria-live="polite">아이보리는 바탕, 먹색은 글자, 올리브는 주요 행동에 사용합니다.</p></section>
<section class="section" aria-labelledby="type-heading">{section_title('02','두 서체가 만드는 위계.','제목은 명조로, 본문과 조작은 고딕으로.').replace('<h2>','<h2 id="type-heading">')}<div class="type-composition"><div class="type-quote"><p class="sample-title">크게 말하는 제목과,<br>조용히 이어지는 문장.</p><p class="sample-latin">A considered space.</p><p>서체의 차이로 역할을 나누고,<br>반복되는 간격으로 흐름을 만듭니다.</p></div><ul class="type-scale"><li><span>명조 제목</span><code>52px / 400</code></li><li><span>안정적으로 읽히는 본문</span><code>18px / 1.9</code></li><li><span>도움말과 분류 라벨</span><code>14px / 1.7</code></li></ul></div></section>
<section class="section" aria-labelledby="grid-heading">{section_title('03','보이지 않아도, 같은 격자.','여백도 구성의 일부입니다.').replace('<h2>','<h2 id="grid-heading">')}<div class="layout-composition"><div class="layout-demo" role="img" aria-label="12열 격자를 7대5로 나눈 구성"><div class="layout-demo-grid" aria-hidden="true">{columns}</div><div class="layout-demo-label" aria-hidden="true"><span>7 COLUMNS</span><span>5 COLUMNS</span></div><p>12 COLUMNS / 24px GUTTER</p></div><div class="layout-notes"><h3>다른 크기에도,<br>같은 관계를 유지합니다.</h3><p>명확한 읽기 열과 바깥 여백.<br>좁은 화면에서는 한 열로 재배치합니다.</p><dl><dt>전체 너비</dt><dd>1200px</dd><dt>읽기 열</dt><dd>720px</dd><dt>바깥 여백</dt><dd>48px / 20px</dd></dl></div></div></section>
</details>""")

filters='<button class="filter-button" type="button" data-filter="all" aria-pressed="true">전체</button>'+''.join(f'<button class="filter-button" type="button" data-filter="{item["id"]}" aria-pressed="false">{item["label"]}</button>' for item in docs)
motifs=['<img class="print" src="assets/plate.svg" alt="" width="850" height="548">','<div class="document-motif motif-type" aria-hidden="true">Aa</div>','<div class="document-motif motif-grid" aria-hidden="true"><i></i><i></i><i></i><i></i></div>']
rows=''.join(f"""<article class="document-row" data-post data-keywords="{escape(' '.join((item['title'], item['summary'], item['kicker'], item['terms'])))}" data-category="{item["id"]}"><span class="document-number" aria-hidden="true">0{i+1}</span><div><span class="document-category">{item["kicker"]}</span><h2><a href="{item["file"]}">{escape(item["title"])}</a></h2><p>{escape(item["summary"])}</p></div>{motifs[i]}</article>
""" for i,item in enumerate(docs))
page('documents.html','디자인 문서','<h1 class="contents-title">전체 글</h1>'+f'<section aria-label="디자인 문서 목록"><div class="document-toolbar"><div class="filters" role="group" aria-label="디자인 문서 분류">{filters}</div><label class="search-field"><span aria-hidden="true">⌕</span><span class="i-sr">디자인 문서 찾기</span><input type="search" aria-label="디자인 문서 찾기" placeholder="색상, 글자, 격자 찾기" data-search></label></div><p class="search-summary" data-search-summary role="status" aria-live="polite">디자인 문서 3개</p><div class="contents">{rows}</div><div class="empty-state" data-empty hidden><h2>일치하는 문서가 없습니다.</h2><p>검색어를 바꾸거나 전체 디자인 문서를 확인하세요.</p><button class="i-button" type="button" data-reset-search>전체 문서 보기</button></div></section>', 'documents.html')

for i,item in enumerate(docs):
    toc=''.join(f'<li><a href="#{section["id"]}">{escape(section["heading"])}</a></li>' for section in item['sections'])
    content=''.join(f'<h2 id="{section["id"]}">{escape(section["heading"])}</h2>{section["html"]}' for section in item['sections'])
    following=docs[(i+1)%len(docs)]
    page(item['file'],item['title'],f'<div class="article-layout"><article><div class="reading-tools"><a class="back-link" href="documents.html">← 전체 글</a>{size_toggle}</div><header class="article-header"><p class="eyebrow">FOUNDATION 0{i+1} / {item["kicker"]}</p><h1>{escape(item["title"])}</h1><div class="article-meta"><span>IVORY GRID {entry["version"]}</span><span>DESIGN DOCUMENT</span></div></header><p class="article-lead">{escape(item["summary"])}</p><div class="prose">{content}</div><p class="article-end">IVORY GRID / COLOUR · TYPE · GRID</p><section class="article-next"><p>다음 글</p><a href="{following["file"]}">{escape(following["title"])} →</a></section></article><aside class="article-aside"><strong>이 글의 순서</strong><ol>{toc}</ol></aside></div>', 'documents.html')

page('components.html','컴포넌트',intro('COMPONENTS &amp; STATES','편집 도구','버튼·입력·선택에도 같은 기준을 적용합니다.<br>라벨과 입력 상태를 바꿔 보세요.')+f'''
<section class="section" style="margin-top:0">{section_title('01','버튼과 라벨','주요 행동과 보조 행동을 구분합니다.')}<div class="component-grid"><div class="demo-frame"><p class="demo-label">BUTTONS / ACTIONS</p><div class="i-row">{size_toggle}<a class="i-button" href="documents.html">목록 보기</a><button class="i-button" type="button" disabled>비활성</button></div><p class="prose">여백을 따라 다음 줄을 읽습니다.</p><p class="demo-notes">글자 확대를 켜면 체크 표시와 올리브색 배경이 나타납니다. 다시 누르면 기본 크기로 돌아갑니다.</p></div><div class="demo-frame--plain"><p class="demo-label">LABELS / DISCLOSURE</p><div class="i-row" style="margin-bottom:24px"><span class="i-tag">기본 라벨</span><span class="i-tag i-tag--filled">선택됨</span></div><details><summary>모든 글자를 명조로 사용하나요?</summary><p>제목에는 명조, 본문과 버튼·입력에는 고딕을 사용합니다. 서체의 차이로 역할과 읽는 순서를 구분합니다.</p></details></div></div></section>
<section class="section">{section_title('02','지면 설정','오류는 문구와 선으로 함께 표시합니다.')}<div class="component-grid"><div class="demo-frame"><p class="demo-label">SETTINGS</p><form class="demo-form" data-demo-form novalidate><div class="i-field"><label class="i-label" for="display-name">지면 이름 (필수)</label><p class="i-help" id="name-help">견본에 표시할 이름을 입력하세요.</p><input class="i-input" id="display-name" name="displayName" maxlength="40" autocomplete="off" required aria-describedby="name-help" placeholder="예: 올리브 특별호"><p class="i-error" id="name-error" data-name-error hidden>지면 이름을 입력해 주세요.</p></div><div class="i-field"><label class="i-label" for="default-category">기본 분류</label><select class="i-select" id="default-category" name="category"><option value="color">색상</option><option value="layout">격자</option></select></div><fieldset><legend>표시 범위</legend><label class="i-choice"><input type="radio" name="visibility" value="global" checked>모든 화면</label><label class="i-choice"><input type="radio" name="visibility" value="local">현재 화면</label></fieldset><label class="i-choice"><input type="checkbox" name="notice" checked>상태 라벨 표시하기</label><div class="i-row"><button class="i-button i-button--primary" type="submit">설정 저장하기</button><button class="i-button" type="reset">초기화</button></div><p class="i-status" data-form-status role="status" aria-live="polite"></p><p class="i-help">현재 브라우저에만 저장되는 컴포넌트 데모입니다.</p></form></div><div><div class="live-preview"><img class="plate" width="850" height="548" src="assets/plate.svg" alt=""><p class="demo-label">IVORY GRID &nbsp; / &nbsp; VOL. 01</p><span class="i-tag" data-preview-tag>특집</span><strong data-preview-name>올리브 특별호</strong><p data-preview-detail></p></div><div class="state-list"><div><strong>기본</strong><span>얇은 경계와 명확한 라벨</span></div><div><strong>초점</strong><span>올리브 외곽선</span></div><div><strong>오류</strong><span>문구와 붉은 경계</span></div><div><strong>완료</strong><span>저장 결과 안내</span></div></div><div class="i-notice" style="margin-top:24px">빈칸으로 저장하면 오류를 표시하고 수정할 입력으로 초점을 이동합니다.</div></div></div></section>''', 'components.html')

slides=''.join(f'<figure class="carousel-figure"><img src="downloads/ivory-grid-0{i}.svg" alt="{alt}" width="1080" height="1350"><figcaption><span>0{i} / {label}</span><a href="downloads/ivory-grid-0{i}.svg" download>SVG 받기 ↓</a></figcaption></figure>' for i,label,alt in [(1,'표지','여백으로 만드는 질서. 아이보리 바탕과 올리브 색면의 표지.'),(2,'타이포그래피','명조 제목, 고딕 본문, 작은 라벨의 서체 위계.'),(3,'구성 원칙','색은 절제하고, 글자는 구분하고, 간격은 반복하는 디자인 원칙.')])
page('carousel.html','카드뉴스',intro('EDITORIAL / ANOTHER FORMAT','카드뉴스','큰 명조 제목, 얇은 선, 절제된 올리브.<br>한 장에 한 가지 디자인 원칙을 담습니다.')+f'<p class="sample-note">1080 × 1350 / 4:5 / 디자인 예시 3장</p><section class="carousel-grid" aria-label="카드뉴스 예시 3장">{slides}</section><section class="carousel-notes"><div><h2>색과 서체의 관계를 공유합니다.</h2><p>아이보리·먹색·올리브, 명조 제목과 고딕 설명을 사용합니다. 큰 색면과 작은 라벨로 정보 위계를 드러냅니다.</p></div><div><h2>정보량은 비율에 맞춰 조정합니다.</h2><p>안전 여백을 남기고 문장을 짧게 나눕니다. 긴 설명은 장을 나누어 구성합니다. SVG는 편집 가능한 글자와 도형으로 제공합니다.</p></div></section>', 'carousel.html')
print('Ivory Grid: 디자인 소개·문서 3종·컴포넌트·카드뉴스 페이지 생성 완료.')

subprocess.run(['node', str(project / 'scripts/starter.mjs'), '--examples'], check=True)
