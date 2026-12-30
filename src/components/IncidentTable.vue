<script setup>
import { count } from '../lib/labels';
defineProps({ list: Array });
</script>

<template>
  <div class="scroll"><table>
    <thead><tr><th>날짜</th><th>사건</th><th>유형</th><th class="num">사망</th><th class="num">실종</th></tr></thead>
    <tbody>
      <tr v-for="i in list" :key="i.id">
        <td class="nw">{{ i.date }}</td>
        <td><a :href="`#incident-${i.id}`">{{ i.title }}</a><br><small>{{ i.place }}</small></td>
        <td class="nw">{{ i.type }}</td>
        <td class="num">{{ count(i.dead) }}</td>
        <td class="num">{{ count(i.missing) }}</td>
      </tr>
      <tr v-if="!list.length"><td colspan="5">조건에 맞는 문서가 없습니다.</td></tr>
    </tbody>
  </table></div>
</template>
