import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const file = readdirSync(process.env.MAKEFUN_INPUT_DIR)[0];
const lines = readFileSync(process.env.MAKEFUN_INPUT_DIR + '/' + file, 'utf8').split('\n');
writeFileSync(process.env.MAKEFUN_OUTPUT_DIR + '/' + file.slice(0, -3) + '.out', lines.map((line) => Array.from(line).reverse().join('')).join('\n') + (lines.pop() ? '\n' : ''));
