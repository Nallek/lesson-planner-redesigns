// Builds index.html (the showcase) from index.template.html + designs.txt.
// designs.txt: one line per mock-up: NN|Name|band|pitch|point|point|point
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dirs = readdirSync(here, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name);
const designs = readFileSync(join(here, 'designs.txt'), 'utf8').split(/\r?\n/).filter(Boolean).map(line => {
  const [num, name, band, pitch, ...points] = line.split('|');
  const dir = dirs.find(d => d.startsWith(num + '-'));
  if (!dir) throw new Error('No folder for ' + num);
  return { num, name, band, pitch, points, dir };
});
const tpl = readFileSync(join(here, 'index.template.html'), 'utf8');
writeFileSync(join(here, 'index.html'), tpl.replace('/*DATA*/[]', JSON.stringify(designs, null, 1)));
console.log('index.html: ' + designs.length + ' designs');
