<script setup>
import { computed, ref } from 'vue';
import WikiArticle from '../components/WikiArticle.vue';
import AnimalCards from '../components/AnimalCards.vue';
import AnimalTable from '../components/AnimalTable.vue';
import CategoryPath from '../components/CategoryPath.vue';
import TrendTable from '../components/TrendTable.vue';
import { meta, rows } from '../lib/db';
import { STATUS } from '../lib/labels';

defineProps({ arg: String });
const groups = rows('SELECT c.id, c.name, COUNT(*) n FROM animals a JOIN categories c ON c.id = a.category_id GROUP BY a.category_id');
const group = ref(''), status = ref(''), look = ref('cards');
const list = computed(() => {   // 고른 조건만 WHERE에 넣어야 인덱스를 쓸 수 있다
  const where = [], params = [];
  if (group.value) { where.push('category_id = ?'); params.push(group.value); }
  if (status.value) { where.push('status = ?'); params.push(status.value); }
  return rows(`SELECT * FROM animal_list ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY category_id, id`, params);
});
const sections = [{ id: 'list', title: '동물 목록' }, { id: 'trend', title: '최근 10년 개체 수 변화' }, { id: 'guide', title: '등급 읽는 법' }];
</script>

<template>
  <WikiArticle title="해양 동물" :sections="sections">
    <template #sub>{{ meta('redlist') }}</template>
    <template #cat><CategoryPath :id="3" /></template>
    <template #lead>이름을 누르면 주요 서식지, 먹이, 멸종 위기 등급과 개체 수, 설명을 볼 수 있습니다. <a href="#compare">두 동물 비교하기</a></template>
    <template #list>
      <div class="filters">
        <label>분류 <select id="grp" v-model="group"><option value="">전체</option><option v-for="g in groups" :key="g.id" :value="g.id">{{ g.name }} ({{ g.n }})</option></select></label>
        <label>등급 <select id="st" v-model="status"><option value="">전체</option><option v-for="(name, k) in STATUS" :key="k" :value="k">{{ k === 'MIX' ? '' : k }} {{ name }}</option></select></label>
        <div class="switch" role="group" aria-label="보기 방식">
          <button type="button" :aria-pressed="look === 'cards'" @click="look = 'cards'">사진</button>
          <button type="button" :aria-pressed="look === 'table'" @click="look = 'table'">표</button>
        </div>
      </div>
      <AnimalCards v-if="look === 'cards'" :list="list" /><AnimalTable v-else :list="list" />
    </template>
    <template #trend><TrendTable /></template>
    <template #guide><p>CR, EN, VU가 멸종 위협 범주이고 CR이 가장 위험합니다. 자세한 기준은 <a href="#status">멸종 위기 등급</a> 문서에 있습니다.</p></template>
  </WikiArticle>
</template>
