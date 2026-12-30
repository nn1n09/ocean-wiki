<script setup>
import Cite from './Cite.vue';
import LinkedText from './LinkedText.vue';
// cite: 마지막 문단 끝에 붙일 각주 번호
defineProps({ list: Array, cite: { type: Array, default: () => [] } });
</script>

<template>
  <p v-for="(p, i) in list" :key="i"><LinkedText :text="p" /><Cite v-if="i === list.length - 1" :n="cite" /></p>
</template>
