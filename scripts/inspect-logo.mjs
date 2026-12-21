import { readFileSync } from 'node:fs';

const svg = readFileSync('public/images/logo.svg', 'utf8');
const groupStart = svg.indexOf('<g transform');
const group = svg.slice(groupStart);
const paths = [...group.matchAll(/<path d="([^"]+)"/g)].map((match) => match[1]);
console.log('group paths', paths.length);
paths.forEach((d, index) => {
  const start = d.match(/M([\d.]+),([\d.]+)/);
  console.log(index, 'len', d.length, 'start', start ? `${start[1]},${start[2]}` : '?');
});
