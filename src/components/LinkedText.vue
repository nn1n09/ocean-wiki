<script setup>
// 본문에 나온 다른 문서의 이름에 링크를 단다. 한 문단에서 같은 이름은 처음 한 번만
import { inject } from 'vue';
const props = defineProps({ text: String });
const links = inject('links', null);
const seen = new Set();
const parts = !links ? [{ text: props.text }] : props.text.split(links.pattern).map((text, i) => {
  if (i % 2 === 0 || seen.has(text)) return { text };
  seen.add(text);
  return { text, href: links.href.get(text) };
});
</script>

<template><template v-for="(p, i) in parts" :key="i"><a v-if="p.href" :href="p.href">{{ p.text }}</a><template v-else>{{ p.text }}</template></template></template>
