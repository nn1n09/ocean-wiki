<script setup>
import { rows } from '../lib/db';
const list = rows('SELECT t.animal_id, t.title, t.change, a.name FROM trends t JOIN animals a ON a.id=t.animal_id ORDER BY a.id');
</script>

<template>
  <div class="scroll"><table>
    <thead><tr><th>이름</th><th>조사 대상</th><th>변화</th></tr></thead>
    <tbody><tr v-for="t in list" :key="t.animal_id"><td class="nw"><a :href="`#animal-${t.animal_id}`">{{ t.name }}</a></td><td>{{ t.title }}</td><td>{{ t.change }}</td></tr></tbody>
  </table></div>
  <p>해마다 조사한 수치를 찾은 종만 실었습니다. 대부분 특정 지역의 값이며 전 세계 개체 수가 아닙니다.</p>
</template>
