<script setup>
import WikiArticle from '../components/WikiArticle.vue';
defineProps({ arg: String });
</script>

<template>
  <WikiArticle title="없는 문서입니다" :sections="[{ id: 'guide', title: '안내' }]" :toc="false">
    <template #guide><p>주소가 바뀌었거나 삭제된 문서입니다. <a href="#home">대문으로 돌아가기</a></p></template>
  </WikiArticle>
</template>
