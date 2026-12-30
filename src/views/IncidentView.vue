<script setup>
import WikiArticle from '../components/WikiArticle.vue';
import CategoryPath from '../components/CategoryPath.vue';
import LinkedText from '../components/LinkedText.vue';
import Mentions from '../components/Mentions.vue';
import Cite from '../components/Cite.vue';
import References from '../components/References.vue';
import { one, sectionsOf } from '../lib/db';
import { useFootnotes } from '../lib/footnotes';
import { mentionsOf, useLinks } from '../lib/links';
import { count } from '../lib/labels';

const props = defineProps({ arg: String });
const i = one('SELECT l.*, i.summary, i.detail, i.asof, i.caution FROM incident_list l JOIN incidents i ON i.id = l.id WHERE l.id = ?', [props.arg]);
useLinks('incident', i.id);
const mentions = mentionsOf('incident', i.id);
const notes = useFootnotes('incident'), cite = notes.cite(i.id, 'detail');
const sections = [{ id: 'summary', title: '개요' }, ...sectionsOf('incident', i.id),
  ...(mentions.length ? [{ id: 'mentions', title: '이 문서를 언급한 문서' }] : []), { id: 'refs', title: '출처와 참고', closed: true }];
</script>

<template>
  <WikiArticle :title="i.title" :sections="sections">
    <template #sub>집계 기준 {{ i.asof }}</template>
    <template #cat><CategoryPath :id="i.category_id" /> | {{ i.type }}</template>
    <template #info>
      <table class="info">
        <caption>{{ i.title }}</caption>
        <tbody>
          <tr><th>날짜</th><td>{{ i.date }}</td></tr>
          <tr><th>장소</th><td>{{ i.place }}</td></tr>
          <tr><th>유형</th><td>{{ i.type }}</td></tr>
          <tr><th>사망</th><td>{{ count(i.dead) }}</td></tr>
          <tr><th>실종</th><td>{{ count(i.missing) }}</td></tr>
          <tr v-if="i.rescued !== null"><th>구조</th><td>{{ count(i.rescued) }}</td></tr>
        </tbody>
      </table>
    </template>
    <template #summary><p><LinkedText :text="i.summary" /><Cite :n="cite" /></p><p><LinkedText :text="i.detail" /></p></template>
    <template #mentions><Mentions :list="mentions" /></template>
    <template #refs><References :sources="notes.sources()" :notes="[i.caution].filter(Boolean)" /></template>
  </WikiArticle>
</template>
