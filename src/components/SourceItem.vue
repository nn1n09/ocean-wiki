<script setup>
import { GRADE } from '../lib/labels';
defineProps({ source: Object, grade: Boolean });
</script>

<template>
  <a :href="source.url" target="_blank" rel="noopener">{{ source.title }}</a>, {{ source.publisher }}, {{ source.published }}
  <a v-if="grade" class="g" :href="`#reliability-${source.grade}`" :title="`${GRADE[source.grade]}. 눌러서 신뢰도 설명 보기`">신뢰도 {{ source.grade }}</a>
</template>
