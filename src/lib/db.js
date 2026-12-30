// 브라우저 안에서 SQLite 파일을 읽는다 (sql.js)
let db;
const prepared = new Map();   // 같은 SQL은 한 번만 해석하고 준비된 문장을 다시 쓴다

export function rows(sql, params = []) {
  let st = prepared.get(sql);
  if (!st) prepared.set(sql, st = db.prepare(sql));
  st.bind(params);
  const out = [];
  while (st.step()) out.push(st.getAsObject());
  st.reset();
  return out;
}
export const one = (sql, params) => rows(sql, params)[0];
export const meta = key => one('SELECT value FROM meta WHERE key=?', [key]).value;

// data/articles-*.md에서 온 본문. 줄마다 한 문단이다
export const sectionsOf = (entity, id) =>
  rows('SELECT title, body FROM sections WHERE entity=? AND entity_id=? ORDER BY ord', [entity, id])
    .map((s, i) => ({ id: `body${i}`, title: s.title, paragraphs: s.body.split('\n').filter(Boolean) }));

// 한 종류의 본문 전체를 한 번에 읽어 번호별로 나눈다
export function allSectionsOf(entity) {
  const groups = {};
  for (const s of rows('SELECT entity_id, ord, title, body FROM sections WHERE entity=? ORDER BY entity_id, ord', [entity])) {
    (groups[s.entity_id] ||= []).push({ id: `body${s.ord}`, title: s.title, paragraphs: s.body.split('\n').filter(Boolean) });
  }
  return groups;
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.append(s);
  });
}

export async function openDb() {
  const SQL = await window.initSqlJs();
  try {
    if (location.protocol === 'file:') throw 0;
    const r = await fetch('data/ocean.sqlite', { cache: 'no-cache' });
    if (!r.ok) throw 0;
    db = new SQL.Database(new Uint8Array(await r.arrayBuffer()));
    db.exec('SELECT 1 FROM links LIMIT 1');   // 파일이 온전한지 확인
  } catch {   // 파일을 직접 열었을 때 쓰는 예비 사본
    await loadScript('data/ocean.db.js');
    db = new SQL.Database(Uint8Array.from(atob(window.OCEAN_DB), c => c.charCodeAt(0)));
  }
}
