# 스타일 관리

## 수정

DESIGN.md의 값과 사용 이유를 먼저 수정한다. 공통 UI와 예시 배치를 맞추고 내보내기·페이지 생성을 실행한다. 모바일·테마·키보드·오류 상태를 확인하고 캡처와 버전을 함께 갱신한다. 생성 CSS를 직접 수정하지 않는다.

## 새 스타일

`node scripts/new-style.mjs <id> --name "이름"`으로 독립된 draft를 만든다. ID는 영문 소문자·숫자·단일 하이픈을 사용한다. 예시·미리보기·매체·사용 규칙을 갖춘 뒤 catalog.json의 상태를 ready로 바꾼다. 색상만 바꾼 상태를 완성본으로 소개하지 않는다.

## 콘텐츠와 검증

예시는 디자인 원칙과 구성 요소를 설명한다. 문서 원본은 docs.json, 페이지 원본은 scripts/build-pages.py다. 캡처는 버전별 previews에 두고 README와 카탈로그에서 연결한다. `npm run check`와 `npm test`를 통과시킨다.
