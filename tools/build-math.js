// Превращает формулы \( ... \) в готовую HTML-разметку KaTeX.
// Исходники с TeX лежат в src/data/*.js, результат — в data/*.js.
// Запуск: npm i katex && node tools/build-math.js
const fs = require('fs'), path = require('path'), katex = require('katex');
const root = path.join(__dirname, '..');
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
let n = 0, bad = 0;
const tex = (s, escapeText) => {
  const parts = s.split(/(\\\([\s\S]*?\\\))/);
  return parts.map((p, i) => {
    if (i % 2 === 0) return escapeText ? esc(p) : p;
    n++;
    try { return katex.renderToString(p.slice(2, -2), { throwOnError: true, output: 'htmlAndMathml', strict: 'ignore' }); }
    catch (e) { bad++; console.error('Ошибка в формуле:', p, e.message); return esc(p); }
  }).join('');
};
for (const f of fs.readdirSync(path.join(root, 'src/data'))) {
  const src = fs.readFileSync(path.join(root, 'src/data', f), 'utf8');
  const w = {}; new Function('window', src)(w);
  const [name] = Object.keys(w);
  // t — обычный текст (экранируем), e — уже HTML
  const out = w[name].map(c => ({ ...c, t: tex(c.t, true), e: tex(c.e, false) }));
  fs.writeFileSync(path.join(root, 'data', f), `window.${name}=${JSON.stringify(out)};\n`);
}
console.log(`Формул: ${n}, ошибок: ${bad}`);
