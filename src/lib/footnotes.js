import { rows } from './db';

// 한 문서 안에서 출처마다 번호를 하나씩 붙인다. 문서에 나오는 순서대로 cite를 불러야 한다
// whole: 처음에 통째로 읽어 둘 종류. 한 화면에서 여러 번호를 쓰는 쓰레기 문서에 쓴다
export function useFootnotes(entity, whole = []) {
  const ids = [], loaded = new Map();
  if (whole.length) {
    for (const r of rows('SELECT entity, entity_id, field, source_id FROM refs WHERE entity IN (SELECT value FROM json_each(?))', [JSON.stringify(whole)])) {
      const key = `${r.entity}/${r.entity_id}`;
      if (!loaded.has(key)) loaded.set(key, []);
      loaded.get(key).push(r);
    }
  }
  // 한 문서의 출처는 한 번에 읽어 두고 항목별로 나눠 쓴다
  const refsOf = (kind, id) => {
    const key = `${kind}/${id}`;
    if (!loaded.has(key)) loaded.set(key, rows('SELECT field, source_id FROM refs WHERE entity=? AND entity_id=?', [kind, id]));
    return loaded.get(key);
  };
  return {
    cite(id, field, kind = entity) {
      return refsOf(kind, id).filter(r => r.field === field).map(({ source_id }) => {
        if (!ids.includes(source_id)) ids.push(source_id);
        return ids.indexOf(source_id) + 1;
      });
    },
    sources: () => rows(`SELECT s.id, s.title, s.publisher, s.url, s.published
      FROM json_each(?) j JOIN sources s ON s.id = j.value ORDER BY j.key`, [JSON.stringify(ids)])
  };
}
