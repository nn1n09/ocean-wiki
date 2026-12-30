<script setup>
import GradeBadge from './GradeBadge.vue';
defineProps({ list: Array });
</script>

<template>
  <div class="scroll"><table>
    <thead><tr><th>이름</th><th>분류</th><th>멸종 위기 등급</th><th>개체 수</th></tr></thead>
    <tbody>
      <tr v-for="a in list" :key="a.id">
        <td class="nw"><a :href="`#animal-${a.id}`">{{ a.name }}</a></td>
        <td class="nw">{{ a.grp }}</td>
        <td><GradeBadge :status="a.status" /></td>
        <td>{{ a.population }}</td>
      </tr>
      <tr v-if="!list.length"><td colspan="4">조건에 맞는 문서가 없습니다.</td></tr>
    </tbody>
  </table></div>
</template>
