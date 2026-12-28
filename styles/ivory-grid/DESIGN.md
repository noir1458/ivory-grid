---
{
  "name": "Ivory Grid",
  "description": "아이보리·먹색·올리브, 명조 제목과 비대칭 격자로 구성한 에디토리얼 디자인 스타일. 버전 0.3.0.",
  "colors": {
    "background": "#f5f1e8",
    "surface": "#fffcf5",
    "paper": "#e8e3d7",
    "text": "#24231f",
    "muted": "#666258",
    "line": "#c9c3b6",
    "control-border": "#827b6e",
    "accent": "#69734d",
    "accent-soft": "#e5e8d8",
    "on-accent": "#fffcf5",
    "focus": "#4f5d2f",
    "danger": "#a33327",
    "success": "#465b36",
    "code-background": "#282b22",
    "code-text": "#f2efdf",
    "accent-text": "#5c6642"
  },
  "typography": {
    "display": {
      "fontFamily": "Iowan Old Style, Palatino Linotype, AppleMyungjo, Noto Serif KR, Batang, Georgia, serif",
      "fontSize": "84px",
      "fontWeight": 400,
      "lineHeight": 1.22,
      "letterSpacing": "-0.055em"
    },
    "h1": {
      "fontFamily": "Iowan Old Style, Palatino Linotype, AppleMyungjo, Noto Serif KR, Batang, Georgia, serif",
      "fontSize": "52px",
      "fontWeight": 400,
      "lineHeight": 1.35,
      "letterSpacing": "-0.045em"
    },
    "h2": {
      "fontFamily": "Iowan Old Style, Palatino Linotype, AppleMyungjo, Noto Serif KR, Batang, Georgia, serif",
      "fontSize": "32px",
      "fontWeight": 400,
      "lineHeight": 1.5,
      "letterSpacing": "-0.035em"
    },
    "body": {
      "fontFamily": "Arial, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif",
      "fontSize": "18px",
      "fontWeight": 400,
      "lineHeight": 1.9,
      "letterSpacing": "-0.02em"
    },
    "small": {
      "fontFamily": "Arial, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif",
      "fontSize": "14px",
      "fontWeight": 400,
      "lineHeight": 1.7,
      "letterSpacing": "0em"
    },
    "mono": {
      "fontFamily": "SFMono-Regular, Consolas, Liberation Mono, monospace",
      "fontSize": "13px",
      "fontWeight": 400,
      "lineHeight": 1.7,
      "letterSpacing": "0em"
    }
  },
  "rounded": {
    "none": "0px"
  },
  "layout": {
    "page": "1200px",
    "reading": "720px",
    "reading-large": "22px",
    "leading": 1.9,
    "edge": "48px",
    "edge-min": "20px",
    "section": "64px"
  },
  "spacing": {
    "xs": "4px",
    "sm": "8px",
    "md": "12px",
    "lg": "16px",
    "xl": "24px",
    "2xl": "32px",
    "3xl": "48px",
    "4xl": "64px",
    "5xl": "96px"
  }
}
---

## Overview

Ivory Grid는 종이 같은 따뜻한 바탕, 명조 제목, 얇은 선과 비대칭 격자로 정보 위계를 만드는 디자인 스타일이다. 스타일 ID는 `ivory-grid`, 버전은 `0.3.0`이다. 색과 형태의 수를 줄이고 글자 크기와 여백의 차이로 화면을 편집한다.

## Colors

상단 JSON 형식 YAML front matter가 정확한 값의 원본이다. background는 전체 바탕, surface는 입력과 예시 표면, paper는 보조 면이다. accent는 주요 행동과 전시 면에 사용한다. 본문은 text, 도움말은 muted로 표시한다. 작은 올리브 라벨과 링크의 호버는 더 짙은 accent-text를 사용한다. 장식용 line과 조작 요소의 control-border를 구분한다.

밝은 바탕 위 올리브 글자, 올리브 바탕 위 on-accent 글자를 짝으로 사용한다. 오류와 완료에는 문구를 함께 제공한다. 여러 색의 장식 배지를 반복하지 않는다.

### Dark mode

```json dark-colors
{
  "background": "#1d2019",
  "surface": "#262b22",
  "paper": "#343a2d",
  "text": "#f5f1e8",
  "muted": "#b8b7ab",
  "line": "#4b5144",
  "control-border": "#929783",
  "accent": "#bcc69e",
  "accent-soft": "#343e26",
  "on-accent": "#1d2019",
  "focus": "#d0d6a9",
  "danger": "#f5aa93",
  "success": "#b9c9a6",
  "code-background": "#11150f",
  "code-text": "#f2efdf",
  "accent-text": "#bcc69e"
}
```

어두운 모드도 종이와 잉크의 역할 관계를 유지한다. 밝은 올리브 위에는 짙은 글자를 사용한다.

## Typography

기본 전시 제목은 84px 명조 400, 페이지 제목 52px, 절 제목 32px다. 본문과 입력·버튼은 고딕을 쓴다. 본문은 18px, 행간 1.9, 보조 정보는 14px를 기본으로 한다. 넓은 제목과 촘촘한 작은 라벨을 대비시킨다. 대문자 영문 라벨은 고정폭 서체와 자간으로 구분한다.

외부 폰트를 불러오지 않는다. 설치된 Iowan Old Style·AppleMyungjo·Batang 등의 시스템 서체를 사용하므로 운영체제에 따라 글자 모양이 달라진다. 명조가 없는 환경에서도 본문과 조작 요소는 읽을 수 있어야 한다.

700px 이하에서는 전시 제목 46px, 페이지 제목 36px, 절 제목 28px로 조정한다. 본문은 18px를 유지한다. 긴 한글 제목·영문·숫자·코드를 함께 확인한다.

## Layout

전체 콘텐츠의 최대 너비는 1200px, 읽기 열은 720px다. 바깥 여백은 데스크톱 48px, 모바일 20px다. 12열 격자를 기준으로 대표 지면은 7:5, 본문은 읽기 열과 보조 목차로 나눈다. 격자선 보이기는 배치 기준을 확인하는 선택 기능이다.

간격은 4·8·12·16·24·32·48·64·96px를 사용한다. 같은 내용 안의 간격과 절 사이 간격을 구분한다. 목록은 번호·분류·제목·설명으로 구성하고 날짜나 조회 수를 장식으로 넣지 않는다.

모바일에서는 한 열로 재배치한다. 문단의 글자를 줄이기보다 바깥 여백과 장식의 크기를 조정한다. 코드와 넓은 표는 해당 영역 안에서만 가로 스크롤한다.

## Elevation & Depth

기본 그림자와 배경 흐림은 없다. 종이색 면, 얇은 경계, 배치의 차이로 구분한다. 모든 내용을 별도 카드로 감싸지 않는다. 큰 색면은 전시와 카드뉴스에서만 필요한 만큼 사용한다.

## Shapes

모서리는 0px다. 일반 구분선은 1px, 중요한 절의 시작은 2px로 표시한다. 버튼과 입력은 1px control-border를 사용한다. 초점은 3px focus 외곽선과 4px 간격으로 표시한다. 사각형과 활자 자체를 그래픽 요소로 사용한다.

## Components

- 버튼: 주요 행동은 올리브 채움, 보조 행동은 바탕색과 선으로 구분한다. 최소 높이 44px, 짧고 분명한 동사를 사용한다.
- 링크: 본문 링크는 밑줄을 제공한다. 제목 링크는 제목 전체를 하나의 영역으로 만든다.
- 필터: 선택된 항목은 올리브 채움과 aria-pressed를 함께 제공한다.
- 입력: 고딕 16px 이상, 라벨과 도움말을 입력 가까이 둔다. 오류는 문구와 테두리로 표시하고 수정할 입력으로 초점을 옮긴다.
- 본문: 안정적인 읽기 열과 행간, 명조 절 제목, 밑줄 링크, 왼쪽 선이 있는 인용, 고정폭 코드를 사용한다.
- 표: 제목 행과 구분선을 제공한다. 넓은 표에는 별도 스크롤 영역을 둔다.
- 테마·격자선: 선택을 현재 브라우저에 저장한다. 저장이 불가능해도 조작은 동작한다.

## Do's and Don'ts

Do: 긴 명조 제목과 짧은 고딕 설명을 함께 사용한다. 격자와 반복 간격을 공유한다. 여백으로 중요도를 구분한다. 밝은·어두운 테마와 좁은 화면을 확인한다.

Don't: 그림자·그라데이션·유리 효과를 추가하지 않는다. 모든 문단을 명조로 바꾸지 않는다. 의미 없는 날짜·통계·개인 서사를 넣지 않는다. 제목을 이미지로 만들어 글자 선택과 읽기를 막지 않는다.

## 지면 편집과 읽기

제호는 데스크톱 60~94px, 모바일 35~52px다. 대표 글 제목은 각각 40~70px와 36~46px로 맞춘다. 확대 본문은 22px, 행간 1.95다.

- 첫 지면에 대표 글 한 편과 이어 읽을 두 편을 배치한다. 주제에 맞춘 판화와 큰 제목을 한 쌍으로 쓰고 다른 글은 작은 제목과 구분선으로 묶는다. 모바일에서는 제목과 읽기 링크가 그림보다 먼저 온다.
- 문서 목록은 검색과 분류에 따라 다시 흐른다. 필터로 한 편만 남아도 빈 열을 두지 않는다. 본문에서는 독자가 18px와 확대 크기를 바꿀 수 있다. 설정은 이 브라우저에서 다음 글까지 이어진다.
- [가디언의 디지털 편집 가이드](https://design.theguardian.com/)에서 글의 비중에 따라 제목 크기와 요약의 분량을 달리하는 방식을 참고했다.

## 실제 페이지에 적용

책과 전시를 소개하는 페이지, 편집자가 글의 비중을 정하는 블로그, 긴 산문에 적합하다. 먼저 사이트의 주제, 주된 행동 한 가지, 실제로 제공되는 자료를 정한다. 파일이 없는 다운로드나 근거 없는 후기·고객 수·가격은 만들지 않는다. 브랜드를 바꿀 때도 제목 크기, 읽기 폭, 사진 유무에 따른 배치와 입력 상태를 유지한다.

- `layout` 값은 `--layout-*`로 내보낸다. `.s-frame`은 전체 폭과 바깥 여백, `.s-story`는 읽기 열, `.s-section`은 문단 간격을 담당한다. 기본 본문은 18px, 확대는 22px다. 800px 이하에서 소개와 설명을 한 열로 바꾼다.
- 랜딩은 `.s-head`, `.s-hero` 안의 `.s-pitch`와 선택적 예시, `.s-notes`, `.s-end` 순서로 조립한다. 제목은 무엇을 제공하는지 말하고 버튼은 클릭 후 일어나는 일을 말한다. 실물 이미지나 동작이 없으면 `.s-plain`을 쓴다.
- 블로그는 `.s-intro`와 `.s-index`에 날짜·분류·제목·요약을 배치한다. `.s-story`는 글쓴이·목차·본문·글 이동을 제공한다. 글이 한 편이면 다른 글 링크를 생략한다. 사진을 넣을 때는 대체 텍스트를 함께 둔다.
- 제품명과 설명이 먼저 읽혀야 한다. `.i-proof`는 표지와 캡션을 한 쌍으로 묶는 견본이다. 다른 사진은 기울이지 않고 figure에 원본 비율로 둔다.
- 첫 글에 그림이 있으면 넓은 두 열, 그림이 없으면 제목과 도입부 한 열을 쓴다. 모바일은 읽기 링크를 그림 위에 둔다. 뒤의 글은 두 열로 정리하고 한 편만 남으면 전체 폭을 쓴다.
- 명조 제목과 작은 분류, 얇은 선으로 글의 경계를 만든다. 본문은 첫 문단 이후 한 글자 들여쓰기, 인용은 본문과 다른 서체와 왼쪽 선을 쓴다. 긴 글에서는 간결한 머리글을 유지한다.
- 제목이 길 때 삽화 높이에 맞춰 잘라내지 않는다. 고정된 호수, 영문 장식, 빈 그림 칸은 생략한다.

저장소의 `guides/start.md`에 생성 명령과 입력 필드가 있다. 다른 코드베이스에서는 기존 링크·경로와 상태 처리를 유지하고 필요한 구성만 옮긴다. 사이트 전체에 기본 HTML 스타일을 적용하는 `components.css`를 기존 서비스에 통째로 덮어씌우지 않는다.

## Medium adaptations

문서·블로그는 guides/blog.md, 웹 UI는 guides/webapp.md, 카드뉴스는 guides/carousel.md를 읽는다. 색과 글자의 관계를 공유하고 정보량·글자 크기·배치는 매체에 맞춰 조정한다.

## Example content

예시는 색상·타이포그래피·격자·여백·컴포넌트·상태만 설명한다. 작업 대화, 개인 배경과 관심사는 예시 글·폼·README·이미지에 반영하지 않는다. 문서 콘텐츠 원본은 examples/ivory-grid/docs.json이다.

## References

- https://www.kinfolk.com/ : 인쇄와 웹을 함께 다루는 에디토리얼 구성의 참고 대상이다. 색상·토큰·도형·문구·코드는 이 저장소에서 독립적으로 정했다.
- https://github.com/google-labs-code/design.md : 디자인 값과 이유를 함께 기록하는 형식 참고. dark-colors와 매체 가이드는 자체 확장이다.
