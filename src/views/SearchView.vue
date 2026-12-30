<script setup>
import WikiArticle from '../components/WikiArticle.vue';
import AnimalTable from '../components/AnimalTable.vue';
import IncidentTable from '../components/IncidentTable.vue';
import { rows } from '../lib/db';

const { arg: q = '' } = defineProps({ arg: String });
const like = [`%${q.replace(/[\\%_]/g, '\\$&')}%`];
const guides = [
  ['status', '멸종 위기 등급', 'cr en vu nt lc dd ex ew ne iucn 적색목록 위급 위기 취약 준위협 관심대상 정보부족'],
  ['reliability', '출처 신뢰도 등급', '각주']
].filter(g => `${g[1]} ${g[2]}`.includes(q.toLowerCase()));
// 제목이 맞는 문서를 먼저, 본문에만 나오는 문서를 뒤에 놓는다
const inSections = (entity, id) => `EXISTS (SELECT 1 FROM sections s WHERE s.entity='${entity}' AND s.entity_id=${id} AND (s.title LIKE ?1 ESCAPE '\\' OR s.body LIKE ?1 ESCAPE '\\'))`;
const has = (...cols) => cols.map(c => `${c} LIKE ?1 ESCAPE '\\'`).join(' OR ');
const animals = rows(`SELECT l.*, ${has('l.name')} AS exact FROM animal_list l JOIN animals a ON a.id = l.id
  WHERE ${has('l.name', 'l.sci', 'l.grp', 'l.habitat', 'l.diet', 'a.summary')} OR ${inSections('animal', 'l.id')} ORDER BY exact DESC, l.id`, like);
const incidents = rows(`SELECT l.*, ${has('l.title')} AS exact FROM incident_list l JOIN incidents i ON i.id = l.id
  WHERE ${has('l.title', 'l.place', 'l.type', 'i.summary', 'i.detail')} OR ${inSections('incident', 'l.id')} ORDER BY exact DESC, l.date DESC`, like);
const litter = rows(`SELECT i.name, i.pct, s.title, s.basis FROM litter_items i JOIN litter_sets s ON s.id=i.set_id
  WHERE i.name LIKE ? ESCAPE '\\'`, like);
const sections = [
  ...(guides.length ? [{ id: 'guides', title: `도움말 (${guides.length})` }] : []),
  { id: 'animals', title: `해양 동물 (${animals.length})` }, { id: 'incidents', title: `사건/사고 (${incidents.length})` }, { id: 'litter', title: `해양 쓰레기 (${litter.length})` }
];
</script>

<template>
  <WikiArticle :title="`“${q}” 검색 결과`" :sections="sections" :toc="false">
    <template #sub>{{ guides.length + animals.length + incidents.length + litter.length }}건</template>
    <template #guides><ul><li v-for="g in guides" :key="g[0]"><a :href="`#${g[0]}`">{{ g[1] }}</a></li></ul></template>
    <template #animals><AnimalTable :list="animals" /></template>
    <template #incidents><IncidentTable :list="incidents" /></template>
    <template #litter>
      <ul v-if="litter.length"><li v-for="(x, i) in litter" :key="i">{{ x.name }} {{ x.pct.toFixed(1) }}% (<a href="#litter">{{ x.title }}</a>, {{ x.basis }} 기준)</li></ul>
      <p v-else>조건에 맞는 항목이 없습니다.</p>
    </template>
  </WikiArticle>
</template>
