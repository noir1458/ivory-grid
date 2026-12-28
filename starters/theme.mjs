// Limit the public override surface to theme roles. Keep arbitrary CSS out of JSON.
export function brandCss(theme) {
  if (theme === undefined) return '';
  const roles = new Set(['accent', 'on-accent', 'focus', 'background', 'text', 'muted', 'control-border']);
  const rules = [];
  for (const [mode, values] of Object.entries(theme)) {
    if (!['light', 'dark'].includes(mode)) throw Error('테마 이름은 light 또는 dark입니다.');
    const declarations = [];
    for (const [role, value] of Object.entries(values)) {
      if (!roles.has(role) || typeof value !== 'string' || !/^#[0-9a-f]{6}$/i.test(value)) {
        throw Error('색상 역할과 #RRGGBB 값을 확인하세요. ' + role);
      }
      declarations.push(`  --color-${role}: ${value};`);
    }
    if (('accent' in values) !== ('on-accent' in values)) throw Error('accent와 on-accent를 함께 지정하세요.');
    rules.push(`html[data-theme="${mode}"] {\n${declarations.join('\n')}\n}`);
  }
  return rules.join('\n') + '\n';
}
