/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const file = process.argv[2];
const s = fs.readFileSync(file, 'utf8');
const re = /(["'`])((?:\\.|(?!\1)[^\\])*?)\1/g;
let m, seen = new Set(), out = [];
while ((m = re.exec(s))) {
  const x = m[2];
  if (x.length >= 12 && x.length <= 200 && /[A-Za-z]/.test(x) && x.includes(' ')) {
    if (/^(https?:|assets\/|\/assets|data:|[.#][a-zA-Z0-9])/.test(x)) continue;
    if (!seen.has(x)) { seen.add(x); out.push(x); }
  }
}
console.log(out.join('\n'));
