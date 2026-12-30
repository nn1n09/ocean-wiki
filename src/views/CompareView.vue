<script setup>
import { computed, ref } from 'vue';
import WikiArticle from '../components/WikiArticle.vue';
import AnimalPhoto from '../components/AnimalPhoto.vue';
import CategoryPath from '../components/CategoryPath.vue';
import GradeBadge from '../components/GradeBadge.vue';
import HabitatMap from '../components/HabitatMap.vue';
import { rows } from '../lib/db';

const { arg = '' } = defineProps({ arg: String });
const names = rows('SELECT id, name FROM animals ORDER BY name');
const known = id => names.some(n => n.id === id);
const [first, second] = arg.split('-').map(Number);
const a = ref(known(first) ? first : 27), b = ref(known(second) ? second : a.value === 28 ? 27 : 28);
const pair = computed(() => {   // 두 종을 한 번에 읽는다
  const found = rows(`SELECT l.*, a.summary FROM animal_list l JOIN animals a ON a.id = l.id WHERE l.id IN (?, ?)`, [a.value, b.value]);
  return [a.value, b.value].map(id => found.find(x => x.id === id));
});
const same = key => pair.value[0][key] === pair.value[1][key];
const sections = [{ id: 'table', title: '한눈에 비교' }];
</script>

<template>
  <WikiArticle title="동물 비교" :sections="sections" :toc="false">
    <template #cat><a href="#animals">해양 동물</a></template>
    <template #lead>두 동물을 골라 등급과 개체 수, 먹이, 서식지를 나란히 봅니다.</template>
    <template #table>
      <div class="filters">
        <label>첫 번째 <select id="cmp-a" v-model="a"><option v-for="n in names" :key="n.id" :value="n.id">{{ n.name }}</option></select></label>
        <label>두 번째 <select id="cmp-b" v-model="b"><option v-for="n in names" :key="n.id" :value="n.id">{{ n.name }}</option></select></label>
      </div>
      <p v-if="a === b">서로 다른 두 동물을 골라 주세요.</p>
      <table class="compare">
        <thead><tr><td></td><th v-for="(x, i) in pair" :key="i"><a :href="`#animal-${x.id}`">{{ x.name }}</a></th></tr></thead>
        <tbody>
          <tr><th>사진</th><td v-for="(x, i) in pair" :key="i + '-' + x.id" class="photo"><AnimalPhoto :animal="x" /></td></tr>
          <tr><th>학명</th><td v-for="(x, i) in pair" :key="i"><i>{{ x.sci }}</i></td></tr>
          <tr><th>분류</th><td v-for="(x, i) in pair" :key="i + '-' + x.id"><CategoryPath :id="x.category_id" /></td></tr>
          <tr><th>등급</th><td v-for="(x, i) in pair" :key="i"><GradeBadge :status="x.status" /><small v-if="i && same('status')"> 같은 등급</small></td></tr>
          <tr><th>개체 수</th><td v-for="(x, i) in pair" :key="i">{{ x.population }}</td></tr>
          <tr><th>먹이</th><td v-for="(x, i) in pair" :key="i">{{ x.diet }}</td></tr>
          <tr><th>서식지</th><td v-for="(x, i) in pair" :key="i + '-' + x.id"><p>{{ x.habitat }}</p><HabitatMap :animal="x" /></td></tr>
          <tr><th>설명</th><td v-for="(x, i) in pair" :key="i">{{ x.summary }}</td></tr>
        </tbody>
      </table>
    </template>
  </WikiArticle>
</template>
