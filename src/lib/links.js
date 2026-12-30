import { provide } from 'vue';
import { rows } from './db';

const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// 이 문서에 나오는 다른 문서의 이름을 LinkedText에 알려 준다. id가 없으면 그 종류 전체
export function useLinks(entity, id = null) {
  const list = rows(`SELECT DISTINCT term, to_entity, to_id FROM links WHERE from_entity=?1 AND ${id === null ? '?2 IS NULL' : 'from_id=?2'}`, [entity, id]);
  if (!list.length) return;
  const href = new Map(list.map(l => [l.term, `#${l.to_entity}-${l.to_id}`]));
  const terms = [...href.keys()].sort((a, b) => b.length - a.length).map(escape).join('|');   // 긴 이름부터 찾는다
  provide('links', { href, pattern: new RegExp(`(${terms})(?![속류])`) });
}

export const mentionsOf = (entity, id) => rows(`
  SELECT DISTINCT l.from_entity AS entity, l.from_id AS id, COALESCE(a.name, i.title, '해양 쓰레기') AS title
  FROM links l
  LEFT JOIN animals a ON l.from_entity = 'animal' AND a.id = l.from_id
  LEFT JOIN incidents i ON l.from_entity = 'incident' AND i.id = l.from_id
  WHERE l.to_entity = ? AND l.to_id = ? ORDER BY title`, [entity, id]);
