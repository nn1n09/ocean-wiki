// 동물 사진을 모두 내려받아 public/images/animals에 넣고 출처를 credits.js에 적는다
// 사용법: npm run photos              이미 있는 사진은 건너뛴다
//         npm run photos -- 4 78 100  적은 번호만 다른 사진으로 바꾼다
import { existsSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import { findPhotos } from '../src/lib/photos.js';

const root = new URL('../', import.meta.url), dir = new URL('public/images/animals/', root);
const realFetch = globalThis.fetch;
// 위키미디어는 누가 요청하는지 밝히도록 요구한다
globalThis.fetch = (url, o = {}) => realFetch(url, { ...o, headers: { 'User-Agent': 'OceanWikiStudentProject/1.0 (school project)' } });
const wait = ms => new Promise(r => setTimeout(r, ms));

// 동물 번호와 학명은 SQLite에서 읽는다
const box = { module: { exports: {} }, console: { ...console, warn() {} }, process, Buffer, require: createRequire(import.meta.url), __filename: '', __dirname: '', TextDecoder, TextEncoder, URL, setTimeout, WebAssembly };
box.exports = box.module.exports;
vm.runInNewContext(readFileSync(new URL('public/vendor/sql-asm.js', root), 'utf8'), box);
const SQL = await (box.module.exports.default || box.module.exports)();
const animals = new SQL.Database(readFileSync(new URL('public/data/ocean.sqlite', root))).exec('SELECT id, name, sci FROM animals ORDER BY id')[0].values.map(([id, name, sci]) => ({ id, name, sci }));

const creditFile = new URL('credits.js', dir), saved = { window: {} };
if (existsSync(creditFile)) vm.runInNewContext(readFileSync(creditFile, 'utf8'), saved);
const credits = { ...saved.window.PHOTO_CREDITS }, missing = [];
const save = () => writeFileSync(creditFile, `// 사진 아래에 표시할 출처입니다. 번호: '출처' 또는 번호: { text, url } 형식입니다.\n// 예) 1: '사진: 홍길동, CC BY 4.0',\nwindow.PHOTO_CREDITS = {\n${Object.entries(credits).map(([k, v]) => `  ${k}: ${JSON.stringify(v)},`).join('\n')}\n};\n`);

const change = process.argv.slice(2).map(Number);
const filesOf = a => readdirSync(dir).filter(f => new RegExp(`^${a.id}\\.(jpe?g|png|webp)$`, 'i').test(f));
const todo = animals.filter(a => change.length ? change.includes(a.id) : !filesOf(a).length);
const photos = await findPhotos(todo, Object.fromEntries(change.map(id => [id, credits[id]?.url])));
for (const a of todo) {
  try {
    const photo = photos[a.id];
    if (!photo) throw new Error('쓸 수 있는 사진이 없음');
    const r = await fetch(photo.src);
    if (!r.ok) throw new Error(`내려받기 실패 ${r.status}`);
    const type = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }[r.headers.get('content-type')?.split(';')[0]];
    if (!type) throw new Error('지원하지 않는 형식');
    const image = Buffer.from(await r.arrayBuffer());
    for (const old of filesOf(a)) unlinkSync(new URL(old, dir));   // 새 사진을 다 받은 뒤에 옛 사진을 지운다
    writeFileSync(new URL(`${a.id}.${type}`, dir), image);
    credits[a.id] = photo.credit;
    save();
    console.log(`${a.id} ${a.name}: 완료`);
  } catch (e) {
    missing.push(`${a.id} ${a.name} (${e.message})`);
    console.log(`${a.id} ${a.name}: ${e.message}`);
  }
  await wait(500);
}
console.log(missing.length ? `\n받지 못한 사진 ${missing.length}장:\n${missing.join('\n')}\n다시 실행하면 빠진 것만 받습니다.` : '\n모두 받았습니다. 이제 npm run build를 실행하세요.');
