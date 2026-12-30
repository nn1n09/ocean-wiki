import { rows } from './db';

export const LEVELS = ['CR', 'EN', 'VU', 'NT', 'LC'];   // 위험도 순서가 있는 등급

// 공통 코드 테이블에서 읽은 이름과 설명. DB를 연 직후 한 번만 채운다
export const STATUS = {}, RISK = {}, GRADE = {};
export function loadLabels() {
  for (const c of rows('SELECT group_code, code, name, note FROM common_codes ORDER BY group_code, sort_order')) {
    if (c.group_code === 'IUCN_STATUS') { STATUS[c.code] = c.name; RISK[c.code] = c.note; }
    if (c.group_code === 'SOURCE_GRADE') GRADE[c.code] = c.name;
  }
}

export const fmt = n => Number(n).toLocaleString('ko-KR');
export const count = n => (n === null ? '미확인' : fmt(n) + '명');
