# Ivory Grid

아이보리 바탕·먹색 글자·올리브 강조, 명조 제목과 비대칭 격자로 구성한 **에디토리얼 디자인 시스템**입니다. 글자와 여백의 차이로 정보 위계를 만듭니다.

`ivory-grid` · **v0.1.0** · 정적 HTML / CSS / JavaScript

![Ivory Grid — 명조 제목과 올리브 색면](previews/ivory-grid/v0.1.0/first-look.jpg)

[전체 소개](previews/ivory-grid/v0.1.0/overview-desktop.jpg) · [모바일 소개](previews/ivory-grid/v0.1.0/overview-mobile.jpg) · [디자인 문서](previews/ivory-grid/v0.1.0/documents-desktop.jpg) · [모바일 문서](previews/ivory-grid/v0.1.0/documents-mobile.jpg) · [어두운 테마](previews/ivory-grid/v0.1.0/documents-dark.jpg) · [컴포넌트](previews/ivory-grid/v0.1.0/components-desktop.jpg) · [카드뉴스](previews/ivory-grid/v0.1.0/carousel-desktop.jpg) · [격자선 표시](previews/ivory-grid/v0.1.0/grid-guides.jpg)

## 디자인 기준

| 요소 | 기본값과 규칙 |
| --- | --- |
| 색상 | 아이보리 `#F5F1E8` · 먹색 `#24231F` · 올리브 `#69734D` |
| 보조 면 / 보조 글자 | `#E8E3D7` / `#666258` |
| 작은 올리브 라벨 | `#5C6642`, 밝은 바탕 위 글자용 |
| 서체 | 제목은 명조, 본문·입력·버튼은 고딕, 작은 영문 라벨은 고정폭 |
| 글자 크기 | 전시 84px · 페이지 제목 52px · 절 제목 32px · 본문 18px |
| 본문 행간 / 읽기 열 | 1.9 / 최대 720px |
| 간격 | 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96px |
| 배치 | 최대 1200px · 12열 격자 · 비대칭 7:5 소개 영역 |
| 바깥 여백 | 데스크톱 48px · 모바일 20px |
| 형태 | 직각 모서리 · 1px 구분선 · 기본 그림자 없음 |

명조 제목으로 주제를 드러내고 고딕 본문으로 읽기를 이어갑니다. 큰 색면과 얇은 선은 필요한 위치에만 사용합니다. 밝은·어두운 테마와 선택 가능한 격자선 표시를 제공합니다.

정확한 값과 사용 이유는 [DESIGN.md](styles/ivory-grid/DESIGN.md)에 있습니다. 외부 폰트를 불러오지 않으며 시스템 서체에 따라 글자 모양이 달라질 수 있습니다.

## 화면과 구성 요소

예시 콘텐츠는 색상·타이포그래피·격자·여백·컴포넌트·상태를 설명합니다.

| 화면 | 확인할 내용 |
| --- | --- |
| [스타일 소개](examples/ivory-grid/index.html) | 팔레트·서체 조합·격자·너비·간격 |
| [디자인 문서 목록](examples/ivory-grid/documents.html) | 제목 위계·검색·분류·빈 결과 |
| [색상 문서](examples/ivory-grid/article.html) | 종이색·잉크색·대비·상태 |
| [글자 문서](examples/ivory-grid/article-type.html) | 명조·고딕·행간·읽기 열 |
| [격자 문서](examples/ivory-grid/article-grid.html) | 비대칭 배치·반복 간격·모바일 |
| [컴포넌트](examples/ivory-grid/components.html) | 버튼·입력·선택·초점·오류·완료 |
| [카드뉴스](examples/ivory-grid/carousel.html) | 디자인 원칙 3장과 편집 가능한 SVG |

폼은 컴포넌트 라벨·분류·표시 범위·상태 라벨의 조작을 보여주는 데모입니다. 폼 입력과 테마·격자선 선택은 현재 브라우저에 저장합니다.

![Ivory Grid — 디자인 문서의 본문 구성](previews/ivory-grid/v0.1.0/article-desktop.jpg)

## 실행과 수정

저장소 폴더에서 다음 명령을 실행하고 `http://localhost:8080`을 엽니다.

```sh
python3 -m http.server 8080 --directory examples/ivory-grid
```

디자인 값은 DESIGN.md, 공통 UI는 components.css, 문서 콘텐츠는 docs.json에서 수정합니다. 원본을 바꾼 뒤 생성 파일을 갱신합니다.

```sh
node scripts/export.mjs ivory-grid
python3 scripts/build-pages.py
npm run check
npm test
```

내보내기와 검증에는 Node.js 20 이상, 페이지 생성에는 Python 3를 사용합니다. 화면 실행에는 외부 패키지가 필요하지 않습니다.

## 파일 안내

| 경로 | 내용 |
| --- | --- |
| [DESIGN.md](styles/ivory-grid/DESIGN.md) | 디자인 값과 사용 규칙의 원본 |
| [components.css](styles/ivory-grid/components.css) | 재사용 가능한 UI와 상태 스타일 |
| [docs.json](examples/ivory-grid/docs.json) | 디자인 문서 콘텐츠 |
| `examples/ivory-grid/assets/site.css` | 예시 화면의 배치 |
| `examples/ivory-grid/downloads/` | DESIGN.md와 카드뉴스 SVG |
| `previews/ivory-grid/v0.1.0/` | 실제 화면 캡처 |
| [guides](guides/) | 문서·웹 UI·카드뉴스 적용 기준 |
| [catalog.json](catalog.json) | 스타일 ID·버전·경로 |

다른 화면에 적용할 때는 DESIGN.md와 해당 매체 가이드를 함께 사용하고 스타일 ID·버전을 기록합니다. 새 스타일은 [CONTRIBUTING.md](CONTRIBUTING.md), 수정 순서는 [AGENTS.md](AGENTS.md)를 따릅니다.

## 참고

- [Kinfolk](https://www.kinfolk.com/): 에디토리얼 구성의 참고 대상. 이 저장소의 팔레트·수치·도형·문구·코드는 독립적으로 정했습니다.
- [Google Labs DESIGN.md](https://github.com/google-labs-code/design.md): 디자인 값과 이유를 함께 기록하는 형식. dark-colors와 매체 가이드는 자체 확장입니다.

[검증 기록](VERIFICATION.md)과 [변경 기록](CHANGELOG.md)을 관리합니다.
