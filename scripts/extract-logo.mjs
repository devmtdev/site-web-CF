import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const svg = readFileSync('public/images/logo.svg', 'utf8');
const group = svg.slice(svg.indexOf('<g transform'));
const paths = [...group.matchAll(/<path d="([^"]+)"/g)]
  .map((match) => match[1])
  .slice(0, 5);
const body = paths.map((d) => `    <path d="${d}" />`).join('\n');
const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="197.417 -138.5 377.417 405" fill="none" aria-hidden="true">
  <g transform="translate(0,768) scale(0.1,-0.1)">
${body}
  </g>
</svg>
`;
mkdirSync(dirname('src/components/brand/logo-mark.svg'), { recursive: true });
writeFileSync('src/components/brand/logo-mark.svg', mark);
console.log(paths.length);
