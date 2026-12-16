// duel/demo/: the review page. It runs the work in progress (src/ built to duel/demo/fight.js) on one
// fight, straight in, while the full game at duel/ keeps its last approved build.
// ?demo=auto lets a bot fight; with no ?demo it is the playable demo fight.
import fs from 'fs';
fs.mkdirSync('duel/demo', { recursive: true });
const s = fs
  .readFileSync('duel/index.html', 'utf8')
  .replace(
    '<head>',
    `<head><base href="../"><script>if(!/[?&]demo/.test(location.search))history.replaceState(null,'',location.pathname+'?demo=1')</script>`,
  )
  .replace('src="fight.js"', 'src="demo/fight.js"')
  .replace('<title>Cinderhold</title>', '<title>Cinderhold demo</title>');
if (!s.includes('demo/fight.js')) throw Error('script tag not found');
fs.writeFileSync('duel/demo/index.html', s);
