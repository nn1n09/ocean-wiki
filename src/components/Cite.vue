<script setup>
import { inject } from 'vue';
defineProps({ n: { type: Array, default: () => [] } });
const openNote = inject('openNote');
</script>

<template>
  <sup v-for="k in n" :key="k"><a :href="`#fn${k}`" :aria-label="`각주 ${k}`" @click.prevent="openNote(k)">[{{ k }}]</a></sup>
</template>
