import fs from 'node:fs';
import path from 'node:path';

export function exportIvoryCards(design,folder) {
  const c=design.colors;
  const serif=design.typography.display.fontFamily;
  const sans=design.typography.body.fontFamily;
  function svg(body,number,title) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350" role="img" aria-labelledby="title"><title id="title">${title}</title><rect width="1080" height="1350" fill="${c.background}"/><g fill="${c.text}" font-family="${sans}"><text x="80" y="122" font-size="44" font-family="${serif}" letter-spacing="-2">Ivory Grid.</text><text x="1000" y="116" text-anchor="end" font-size="20" letter-spacing="2">TYPE &amp; SPACE</text><path d="M80 160H1000" stroke="${c.text}" stroke-width="2"/>${body}<path d="M80 1200H1000" stroke="${c.line}"/><text x="80" y="1260" font-size="22" fill="${c.muted}">IVORY GRID 0.1.0 / DESIGN SYSTEM</text><text x="1000" y="1260" text-anchor="end" font-size="24" fill="${c.muted}">0${number} / 03</text></g></svg>`;
  }
  const slides=[
    ['여백으로 만드는 질서',`<text x="80" y="270" font-size="23" letter-spacing="3" fill="${c['accent-text']}">COLOUR / TYPE / GRID</text><g font-family="${serif}" font-weight="400" font-size="104" letter-spacing="-5"><text x="75" y="438">여백으로</text><text x="75" y="580">만드는 질서.</text></g><text x="80" y="683" font-size="32" fill="${c.muted}">종이 같은 바탕, 명조의 리듬, 절제된 올리브.</text><rect x="390" y="760" width="610" height="365" fill="${c.accent}"/><text x="440" y="1045" font-family="${serif}" font-size="290" letter-spacing="-20" fill="${c['on-accent']}">Aa</text><path d="M80 760H330M80 802H330M80 844H270" stroke="${c.line}"/><text x="80" y="1108" font-size="22" fill="${c.muted}">FORM / 01</text>`],
    ['서체로 구분하는 세 가지 역할',`<text x="80" y="300" font-family="${serif}" font-size="76" letter-spacing="-4">서체가 만드는 위계.</text>${[['01','크게 말하는 제목','명조 / 큰 크기 / 넓은 여백'],['02','안정적으로 읽히는 본문','고딕 / 충분한 행간 / 제한된 읽기 너비'],['03','조용히 보조하는 라벨','작은 크기 / 분명한 대비 / 일정한 간격']].map((r,i)=>`<g transform="translate(0 ${i*260})"><path d="M80 395H1000" stroke="${c.line}"/><text x="80" y="470" font-size="25" fill="${c['accent-text']}">${r[0]}</text><text x="170" y="478" font-family="${i===0?serif:sans}" font-size="${i===0?58:43}" letter-spacing="-2">${r[1]}</text><text x="170" y="552" font-size="29" fill="${c.muted}">${r[2]}</text></g>`).join('')}`],
    ['색은 절제하고 글자는 구분하고 간격은 반복합니다',`<text x="80" y="278" font-size="23" fill="${c['accent-text']}" letter-spacing="3">THREE DESIGN PRINCIPLES</text><g font-family="${serif}" font-size="83" letter-spacing="-4"><text x="75" y="430">색은 절제하고,</text><text x="75" y="553">글자는 구분하고,</text><text x="75" y="676">간격은 반복합니다.</text></g><g fill="${c.accent}"><rect x="80" y="800" width="200" height="205"/><rect x="320" y="800" width="200" height="205" opacity=".75"/><rect x="560" y="800" width="200" height="205" opacity=".5"/><rect x="800" y="800" width="200" height="205" opacity=".25"/></g><text x="80" y="1090" font-size="31" fill="${c.muted}">같은 격자 위에서, 서로 다른 크기의 정보.</text>`]
  ];
  fs.mkdirSync(path.join(folder,'downloads'),{recursive:true});
  slides.forEach(([title,body],i)=>fs.writeFileSync(path.join(folder,`downloads/ivory-grid-0${i+1}.svg`),svg(body,i+1,title)));
}
