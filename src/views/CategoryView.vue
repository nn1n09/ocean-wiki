<script setup>
import WikiArticle from '../components/WikiArticle.vue';
import AnimalTable from '../components/AnimalTable.vue';
import CategoryPath from '../components/CategoryPath.vue';
import CategoryTree from '../components/CategoryTree.vue';
import IncidentTable from '../components/IncidentTable.vue';
import { one, rows } from '../lib/db';

const { arg = '1' } = defineProps({ arg: String });
const c = one('SELECT id, name FROM categories WHERE id=?', [arg]);
const nodes = rows('SELECT c.id, c.parent_id, c.name, k.n FROM categories c JOIN category_counts k ON k.id = c.id ORDER BY c.id');
const hasChild = nodes.some(n => n.parent_id === c.id);

// 이 분류와 모든 하위 분류
const below = `WITH RECURSIVE sub(id) AS (
  SELECT ?1 UNION ALL SELECT c.id FROM categories c JOIN sub ON c.parent_id = sub.id
)`;
const whole = c.id === 1;   // 맨 위 분류에서는 목록 대신 나무 그림만 보여 준다
const animals = whole ? [] : rows(`${below} SELECT * FROM animal_list WHERE category_id IN sub ORDER BY category_id, id`, [c.id]);
const incidents = whole ? [] : rows(`${below} SELECT * FROM incident_list WHERE category_id IN sub ORDER BY date DESC, id`, [c.id]);
const litter = whole ? [] : rows(`${below} SELECT id, title FROM litter_sets WHERE category_id IN sub ORDER BY id`, [c.id]);
const sections = [
  ...(hasChild ? [{ id: 'tree', title: whole ? '전체 분류' : '하위 분류' }] : []),
  ...(animals.length ? [{ id: 'animals', title: `해양 동물 (${animals.length})` }] : []),
  ...(incidents.length ? [{ id: 'incidents', title: `사건/사고 (${incidents.length})` }] : []),
  ...(litter.length ? [{ id: 'litter', title: `해양 쓰레기 (${litter.length})` }] : [])
];
</script>

<template>
  <WikiArticle :title="whole ? '분류' : `분류: ${c.name}`" :sections="sections" :toc="false">
    <template #sub>항목 {{ nodes.find(n => n.id === c.id).n }}개</template>
    <template v-if="!whole" #cat><CategoryPath :id="c.id" /></template>
    <template v-if="whole" #lead>이름을 누르면 그 분류와 하위 분류의 문서를 모두 볼 수 있습니다.</template>
    <template #tree><CategoryTree :nodes="nodes" :parent="c.id" /></template>
    <template #animals><AnimalTable :list="animals" /></template>
    <template #incidents><IncidentTable :list="incidents" /></template>
    <template #litter><ul><li v-for="s in litter" :key="s.id"><a href="#litter">{{ s.title }}</a></li></ul></template>
  </WikiArticle>
</template>
