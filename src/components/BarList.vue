<script setup>
// items: [{ name, size, main, extra?, rest? }]. 가장 큰 size가 막대 전체 길이가 된다
import { computed } from 'vue';
const props = defineProps({ items: Array });
const max = computed(() => Math.max(...props.items.map(x => x.size)));
</script>

<template>
  <div class="bars">
    <div v-for="x in items" :key="x.name" class="bar">
      <span>{{ x.name }}</span>
      <div class="track"><div class="fill" :class="{ rest: x.rest }" :style="{ width: x.size / max * 100 + '%' }"></div></div>
      <span class="val"><b>{{ x.main }}</b> <span v-if="x.extra">{{ x.extra }}</span></span>
    </div>
  </div>
</template>
