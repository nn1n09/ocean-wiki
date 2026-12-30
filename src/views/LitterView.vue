<script setup>
import WikiArticle from '../components/WikiArticle.vue';
import BarList from '../components/BarList.vue';
import Cite from '../components/Cite.vue';
import References from '../components/References.vue';
import SubSections from '../components/SubSections.vue';
import { allSectionsOf, meta, rows } from '../lib/db';
import { useFootnotes } from '../lib/footnotes';
import { useLinks } from '../lib/links';
import { fmt } from '../lib/labels';

defineProps({ arg: String });
useLinks('litter');
const notes = useFootnotes('litter', ['litter', 'part']);
const texts = allSectionsOf('litter');
const text = n => ({ items: texts[n], cite: notes.cite(n, 'data', 'part') });
const sets = rows('SELECT id, title, period, basis, unit, note FROM litter_sets ORDER BY id');
const items = rows('SELECT set_id, name, value, pct FROM litter_items ORDER BY set_id, ord');   // 표마다 묻지 않고 한 번에 읽는다

// 각주 번호가 문서 순서를 따르도록 위에서부터 차례로 만든다
const overview = text(1);
const charts = sets.slice(0, 3).map(s => ({
  ...s, slot: `set${s.id}`, cite: notes.cite(s.id, 'data'),
  bars: items.filter(x => x.set_id === s.id)
    .map(x => ({ name: x.name, size: x.pct, main: x.pct.toFixed(1) + '%', extra: fmt(x.value) + s.unit, rest: x.name.startsWith('그 밖') }))
}));
const yearlyCite = notes.cite(4, 'data');
const kinds = text(2);
const decayCite = notes.cite(6, 'data');
const origin = text(3), harm = text(4), effort = text(5);
const compareCite = notes.cite(5, 'data');

const yearly = rows('SELECT year, total, coastal, ROUND(100.0*coastal/total,1) share FROM litter_yearly ORDER BY year');
const decay = rows('SELECT name, years, label FROM litter_decay ORDER BY ord').map(d => ({ name: d.name, size: d.years, main: d.label }));
const cautions = [...sets.map(s => `${s.title}: ${s.note}`), '부서지는 시간은 재질과 크기, 햇빛, 수온에 따라 크게 달라지며 실제로 수백 년을 지켜본 값이 아닙니다.'];
const sections = [
  { id: 'overview', title: '얼마나 많고 어디에 쌓이나' }, ...charts.map(c => ({ id: c.slot, title: c.title })),
  { id: 'yearly', title: '한국: 연도별 수거량' }, { id: 'kinds', title: '쓰레기별 특징' }, { id: 'decay', title: '부서지는 데 걸리는 시간' },
  { id: 'origin', title: '어디서 오나' }, { id: 'harm', title: '생물과 사람에게 주는 피해' }, { id: 'effort', title: '줄이기 위한 노력' },
  { id: 'compare', title: '무게로 볼까, 개수로 볼까' }, { id: 'refs', title: '출처와 참고', closed: true }
];
</script>

<template>
  <WikiArticle title="해양 쓰레기 비율" :sections="sections">
    <template #sub>{{ meta('as_of') }} 기준</template>
    <template #cat><a href="#home">해양위키</a></template>
    <template #lead>바다에 버려진 쓰레기는 무엇이고, 어디서 와서, 어떤 피해를 주는지 정리한 문서입니다. 통계는 2026년 12월까지 공개된 최신 자료인 2025년 값을 중심으로 썼습니다.</template>
    <template #overview><SubSections v-bind="overview" /></template>
    <template v-for="c in charts" :key="c.id" #[c.slot]>
      <p>{{ c.period }} · <b>{{ c.basis }} 기준</b><Cite :n="c.cite" /></p>
      <BarList :items="c.bars" />
    </template>
    <template #yearly>
      <div class="scroll"><table>
        <thead><tr><th>연도</th><th class="num">총 수거량(톤)</th><th class="num">해안 쓰레기(톤)</th><th class="num">해안 비율</th></tr></thead>
        <tbody><tr v-for="y in yearly" :key="y.year"><td>{{ y.year }}</td><td class="num">{{ fmt(y.total) }}</td><td class="num">{{ fmt(y.coastal) }}</td><td class="num">{{ y.share.toFixed(1) }}%</td></tr></tbody>
      </table></div>
      <p>2021년부터 2025년까지 19.8% 늘었습니다.<Cite :n="yearlyCite" /></p>
    </template>
    <template #kinds><SubSections v-bind="kinds" /></template>
    <template #decay>
      <p>바다에 버려진 물건이 눈에 보이지 않을 만큼 부서지기까지 걸리는 시간의 추정치입니다.<Cite :n="decayCite" /> 플라스틱은 이 시간이 지나도 사라지지 않고 미세플라스틱으로 남습니다.</p>
      <BarList :items="decay" />
    </template>
    <template #origin><SubSections v-bind="origin" /></template>
    <template #harm><SubSections v-bind="harm" /></template>
    <template #effort><SubSections v-bind="effort" /></template>
    <template #compare><p>같은 한국 해안이라도 플라스틱은 무게로 재면 53.6%이고, 개수로 세면 2022년 92.2%, 2023년 87%입니다.<Cite :n="compareCite" /> 플라스틱은 가볍고 잘게 부서져 개수가 많이 잡히기 때문입니다. 그래서 개수 기준 표와 무게 기준 표는 서로 비교할 수 없습니다.</p></template>
    <template #refs><References :sources="notes.sources()" :notes="cautions" /></template>
  </WikiArticle>
</template>
