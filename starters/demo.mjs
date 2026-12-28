import fs from 'node:fs';

// Local file URLs may open the SVG in a tab. Keep the download usable offline.
export function coverHref() {
  return 'data:image/svg+xml;base64,' + fs.readFileSync(new URL('./cover.svg', import.meta.url)).toString('base64');
}

export const demo = `
  <figure class="i-proof" id="demo">
    <img src="assets/cover.svg" alt="아이보리색 표지에 올리브색 선이 파도처럼 겹쳐진 활자의 결 책 표지">
    <figcaption>활자의 결 · 2 : 3</figcaption>
  </figure>`;
