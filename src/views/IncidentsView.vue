<script setup>
import { computed, ref } from 'vue';
import WikiArticle from '../components/WikiArticle.vue';
import IncidentTable from '../components/IncidentTable.vue';
import CategoryPath from '../components/CategoryPath.vue';
import IncidentMap from '../components/IncidentMap.vue';
import BarList from '../components/BarList.vue';
import Cite from '../components/Cite.vue';
import References from '../components/References.vue';
import { meta, rows } from '../lib/db';
import { useFootnotes } from '../lib/footnotes';
import { fmt } from '../lib/labels';

defineProps({ arg: String });
const notes = useFootnotes('incident'), stats = notes.cite(0, 'stats');
const regions = rows('SELECT id, name FROM categories WHERE parent_id = 2 ORDER BY id');
const years = rows('SELECT substr(date, 1, 4) y, COUNT(*) n FROM incidents GROUP BY y ORDER BY y DESC');
const types = rows('SELECT t.id, t.name, COUNT(*) n FROM incident_types t JOIN incident_type_map m ON m.type_id = t.id GROUP BY t.id ORDER BY n DESC, t.name');
const region = ref(''), year = ref(''), type = ref('');
const list = computed(() => {   // 고른 조건만 WHERE에 넣어야 인덱스를 쓸 수 있다
  const where = [], params = [];
  if (region.value) { where.push('l.category_id = ?'); params.push(region.value); }
  if (year.value) { where.push('l.date BETWEEN ? AND ?'); params.push(`${year.value}-01-01`, `${year.value}-12-31`); }
  if (type.value) { where.push('l.id IN (SELECT incident_id FROM incident_type_map WHERE type_id = ?)'); params.push(type.value); }
  return rows(`SELECT l.*, p.lat, p.lon FROM incident_list l LEFT JOIN incident_points p ON p.incident_id = l.id
    ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY l.date DESC, l.id`, params);
});
const yearly = rows('SELECT year, accidents, dead_missing, injured FROM vessel_yearly ORDER BY year');
const kinds = [
  { name: '어선', size: 65.8, main: '65.8%', extra: '2,312건' },
  { name: '화물선 등 비어선', size: 17.2, main: '17.2%', extra: '603건' },
  { name: '수상레저기구', size: 17.0, main: '17.0%', extra: '598건' }
];
const sections = [
  { id: 'list', title: '사건 목록' }, { id: 'stats', title: '우리나라 해양사고 통계' },
  { id: 'vessel', title: '어선사고 추이' }, { id: 'refs', title: '출처와 참고', closed: true }
];
</script>

<template>
  <WikiArticle title="사건/사고" :sections="sections">
    <template #sub>2021년 1월 1일 ~ {{ meta('as_of') }} · 최신순</template>
    <template #cat><CategoryPath :id="2" /></template>
    <template #lead>언론 보도와 공개 자료로 확인한 최근 5년여의 주요 해양 사건사고입니다. 모든 사고를 담은 전수 목록은 아닙니다.</template>
    <template #list>
      <div class="filters"><label>지역 <select id="region" v-model="region"><option value="">전체</option><option v-for="r in regions" :key="r.id" :value="r.id">{{ r.name }}</option></select></label>
        <label>연도 <select id="year" v-model="year"><option value="">전체</option><option v-for="y in years" :key="y.y" :value="y.y">{{ y.y }} ({{ y.n }})</option></select></label>
        <label>유형 <select id="type" v-model="type"><option value="">전체</option><option v-for="t in types" :key="t.id" :value="t.id">{{ t.name }} ({{ t.n }})</option></select></label>
        <span class="sub">{{ list.length }}건</span>
      </div>
      <IncidentMap :list="list" />
      <IncidentTable :list="list" />
    </template>
    <template #stats>
      <p>2025년 우리나라에서는 해양사고가 3,513건 일어나 137명이 숨지거나 실종됐습니다. 사고는 전년보다 7.9% 늘었지만 인명 피해는 16.5% 줄었습니다.<Cite :n="stats" /> 하루에 열 건 가까이 일어난 셈입니다.</p>
      <BarList :items="kinds" />
      <p>사고 종류로는 기관 손상이 29.9%로 가장 많고, 그물 같은 부유물이 감기는 사고가 15.2%, 침수가 8.3%입니다. 전복이나 침몰은 건수가 적지만 한 번에 많은 사람이 다칩니다.</p>
    </template>
    <template #vessel>
      <div class="scroll"><table>
        <thead><tr><th>연도</th><th class="num">사고</th><th class="num">사망·실종</th><th class="num">부상</th></tr></thead>
        <tbody><tr v-for="v in yearly" :key="v.year"><td>{{ v.year }}</td><td class="num">{{ fmt(v.accidents) }}건</td><td class="num">{{ v.dead_missing }}명</td><td class="num">{{ v.injured }}명</td></tr></tbody>
      </table></div>
      <p>어선사고는 2022년 이후 해마다 늘었습니다. 2026년에는 7월까지 1,201건이 일어났습니다. 배가 낡고 선원이 나이 들어 가는 데다, 혼자 조업하는 작은 배가 많아 바다에 빠져도 도와줄 사람이 없는 경우가 많습니다.</p>
    </template>
    <template #refs><References :sources="notes.sources()" :notes="['사망·실종자 수는 각 문서에 적힌 기준일의 집계입니다. “미확인”은 출처에 숫자가 없다는 뜻입니다.']" /></template>
  </WikiArticle>
</template>
