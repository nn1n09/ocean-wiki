<script setup>
import WikiArticle from '../components/WikiArticle.vue';
import AnimalPhoto from '../components/AnimalPhoto.vue';
import CategoryPath from '../components/CategoryPath.vue';
import LinkedText from '../components/LinkedText.vue';
import Mentions from '../components/Mentions.vue';
import Cite from '../components/Cite.vue';
import GradeBadge from '../components/GradeBadge.vue';
import HabitatMap from '../components/HabitatMap.vue';
import Paragraphs from '../components/Paragraphs.vue';
import References from '../components/References.vue';
import TrendChart from '../components/TrendChart.vue';
import { one, rows, sectionsOf } from '../lib/db';
import { useFootnotes } from '../lib/footnotes';
import { mentionsOf, useLinks } from '../lib/links';
import { fmt } from '../lib/labels';

const props = defineProps({ arg: String });
const a = one('SELECT l.*, a.summary, a.caution FROM animal_list l JOIN animals a ON a.id = l.id WHERE l.id = ?', [props.arg]);
useLinks('animal', a.id);
const mentions = mentionsOf('animal', a.id);
const unknown = a.population.startsWith('이번 조사에서') || a.population === '총수 미확인';
const trend = one('SELECT title, unit, change, note FROM trends WHERE animal_id=?', [a.id]);
const points = rows('SELECT year, value, lo, hi, other FROM trend_points WHERE animal_id=? ORDER BY year, other', [a.id]);

const notes = useFootnotes('animal'), cite = {};
for (const field of ['summary', 'body', 'habitat', 'diet', 'status', !unknown && 'population', trend && 'trend', 'caution'].filter(Boolean)) cite[field] = notes.cite(a.id, field);

const sections = [
  { id: 'summary', title: '설명' }, ...sectionsOf('animal', a.id),
  { id: 'habitat', title: '주요 서식지' }, { id: 'diet', title: '먹이' }, { id: 'status', title: '멸종 위기 등급 및 개체 수' },
  ...(trend ? [{ id: 'trend', title: '최근 10년 개체 수 변화' }] : []),
  ...(mentions.length ? [{ id: 'mentions', title: '이 문서를 언급한 문서' }] : []),
  { id: 'refs', title: '출처와 참고', closed: true }
];
</script>

<template>
  <WikiArticle :title="a.name" :sections="sections">
    <template #sub><i>{{ a.sci }}</i></template>
    <template #cat><CategoryPath :id="a.category_id" /></template>
    <template #info>
      <table class="info">
        <caption>{{ a.name }}<i>{{ a.sci }}</i></caption>
        <tbody>
          <tr><td id="photo" colspan="2" class="photo"><AnimalPhoto :animal="a" /></td></tr>
          <tr><th>분류</th><td>{{ a.grp }}</td></tr>
          <tr><th>등급</th><td><GradeBadge :status="a.status" /></td></tr>
          <tr><th>개체 수</th><td>{{ unknown ? '미확인' : a.population }}</td></tr>
          <tr><th>서식지</th><td>{{ a.habitat }}</td></tr>
          <tr><th>먹이</th><td>{{ a.diet }}</td></tr>
        </tbody>
      </table>
    </template>
    <template #summary><p><LinkedText :text="a.summary" /><Cite :n="cite.summary" /></p></template>
    <template #body0="{ section }"><Paragraphs :list="section.paragraphs" :cite="cite.body" /></template>
    <template #habitat><p>{{ a.habitat }}<Cite :n="cite.habitat" /></p><HabitatMap :animal="a" /></template>
    <template #diet><p>{{ a.diet }}<Cite :n="cite.diet" /></p></template>
    <template #status>
      <p>IUCN 등급: <GradeBadge :status="a.status" /><Cite :n="cite.status" /></p>
      <p>개체 수: {{ unknown ? '믿을 만한 전체 수치를 찾지 못함' : a.population }}<Cite :n="cite.population" /></p>
      <p><a :href="`#compare-${a.id}`">다른 동물과 비교하기</a></p>
    </template>
    <template #trend>
      <p><b>{{ trend.change }}</b><Cite :n="cite.trend" /></p>
      <p class="sub">{{ trend.title }}{{ trend.unit ? ` (단위: ${trend.unit})` : '' }}</p>
      <TrendChart :points="points" :label="`${trend.title}. ${trend.change}`" />
      <p v-if="points.some(p => p.other)" class="sub">빈 원은 조사 방법이 다른 값입니다.</p>
      <details class="data">
        <summary>수치 표로 보기</summary>
        <div class="scroll"><table>
          <thead><tr><th>연도</th><th class="num">값</th><th class="num">추정 범위</th></tr></thead>
          <tbody><tr v-for="(p, i) in points" :key="i"><td>{{ p.year }}</td><td class="num">{{ p.value === null ? '범위만 발표' : fmt(p.value) }}</td><td class="num">{{ p.lo === null ? '없음' : `${fmt(p.lo)}~${fmt(p.hi)}` }}</td></tr></tbody>
        </table></div>
      </details>
    </template>
    <template #mentions><Mentions :list="mentions" /></template>
    <template #refs><References :sources="notes.sources()" :notes="[a.caution, trend?.note].filter(Boolean)" /></template>
  </WikiArticle>
</template>
