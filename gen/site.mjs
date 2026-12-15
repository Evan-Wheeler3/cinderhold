// index.html at the repo root: the duel page, pointed at the assets in pub/ so it works
// when GitHub Pages serves the repo straight from a branch (Pages will not follow the duel/d symlink)
import fs from 'fs';
const s = fs.readFileSync('duel/index.html', 'utf8')
  .replace('<head>', '<head><base href="pub/">')
  .replace('src="fight.js"', 'src="../duel/fight.js"');
if (!s.includes('../duel/fight.js')) throw Error('script tag not found');
fs.writeFileSync('index.html', s);
