<script setup>
import Paragraphs from './Paragraphs.vue';
defineProps({ items: Array, cite: Array });
</script>

<template>
  <template v-for="(s, i) in items" :key="s.id">
    <h3>{{ s.title }}</h3>
    <Paragraphs :list="s.paragraphs" :cite="i ? [] : cite" />
  </template>
</template>
