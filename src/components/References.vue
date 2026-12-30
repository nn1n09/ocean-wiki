<script setup>
import SourceItem from './SourceItem.vue';
// notes: 자료를 볼 때 참고할 점
defineProps({ sources: Array, notes: { type: Array, default: () => [] } });
</script>

<template>
  <ul v-if="notes.length" class="fn"><li v-for="n in notes" :key="n">{{ n }}</li></ul>
  <ol class="fn"><li v-for="(s, i) in sources" :id="`fn${i + 1}`" :key="s.id"><SourceItem :source="s" /></li></ol>
</template>
