# Ivory Grid

`catalog.json`과 `styles/ivory-grid/DESIGN.md`에서 스타일 ID·버전·경로를 확인한다. 현재 스타일은 Ivory Grid 0.3.0이다.

1. 선택한 스타일 문서와 매체별 guides를 먼저 읽는다. 다른 스타일을 임의로 섞지 않는다.
2. 정확한 값은 DESIGN.md, 공통 UI는 styles/ivory-grid/components.css가 원본이다. 생성 CSS는 직접 수정하지 않는다.
3. 예시 배치는 examples/ivory-grid/assets/site.css, 페이지 구조는 scripts/build-pages.py, 문서 콘텐츠는 examples/ivory-grid/docs.json에서 수정한다.
4. `node scripts/export.mjs ivory-grid`와 `python3 scripts/build-pages.py`로 생성 파일을 갱신한다. 규칙·코드·예시·캡처를 함께 맞춘다.
5. 완료 전 `npm run check`와 `npm test`를 실행한다. 화면 변경 시 모바일·테마·초점·오류·링크를 확인한다.
6. 예시 콘텐츠는 색상·타이포그래피·격자·여백·컴포넌트·상태 설명으로 한정한다. 작업 대화·개인 배경·관심사를 README·예시 글·폼·이미지에 넣지 않는다.
7. 새 스타일은 별도 ID의 draft로 만든다. 기존 스타일을 덮어쓰지 않는다. CONTRIBUTING.md를 따른다.

## 새 프로젝트 적용

랜딩이나 블로그를 요청받으면 `guides/start.md`와 `starters/`를 먼저 확인한다. 실제 글·상품과 제공된 링크를 우선한다. 저장소 예시의 이름이나 장식, 수치, 동작을 다른 프로젝트에 그대로 남기지 않는다. 기존 서비스는 사용 중인 라우팅과 데이터 모델을 유지한다. 새 정적 사이트는 `npm run starter -- landing|blog 새폴더 [콘텐츠.json]`으로 생성할 수 있다.
