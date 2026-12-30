<script setup>
import WikiArticle from '../components/WikiArticle.vue';
import IncidentTable from '../components/IncidentTable.vue';
import TrendTable from '../components/TrendTable.vue';
import { meta, one, rows } from '../lib/db';

defineProps({ arg: String });
const total = one('SELECT (SELECT COUNT(*) FROM incidents) incidents, (SELECT COUNT(*) FROM animals) animals');
const recent = rows('SELECT * FROM incident_list ORDER BY date DESC, id LIMIT 5');
const sections = [{ id: 'doors', title: '목록' }, { id: 'recent', title: '최근 사건/사고' }, { id: 'trend', title: '최근 10년 개체 수 변화' }];
</script>

<template>
  <WikiArticle title="해양위키" :sections="sections" :toc="false">
    <template #sub>{{ meta('as_of') }} 기준</template>
    <template #lead>바다에서 일어난 사건사고, 바다에 사는 동물, 바다를 떠도는 쓰레기를 출처와 함께 정리한 위키입니다.</template>
    <template #doors>
      <div class="doors">
        <a href="#incidents"><b>사건/사고</b><span>2021~2026년 해양 사건사고 {{ total.incidents }}건</span></a>
        <a href="#animals"><b>해양 동물</b><span>서식지, 먹이, 등급, 개체 수 {{ total.animals }}종</span></a>
        <a href="#litter"><b>해양 쓰레기 비율</b><span>품목별, 재질별, 위치별 구성</span></a>
      </div>
      <p><a href="#categories">분류로 찾기</a> · <a href="#compare">동물 비교하기</a></p>
    </template>
    <template #recent><IncidentTable :list="recent" /><p><a href="#incidents">전체 사건/사고 보기</a></p></template>
    <template #trend><TrendTable /></template>
  </WikiArticle>
</template>
