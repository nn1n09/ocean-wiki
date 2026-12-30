<script setup>
import { computed, ref } from 'vue';
import GroupIcon from './GroupIcon.vue';
import { loadPhotos, photos } from '../lib/photoStore';
const props = defineProps({ animal: Object });
const done = ref(false), broken = ref(false);
const photo = computed(() => !broken.value && photos[props.animal.id]);
loadPhotos([props.animal]).catch(() => {}).finally(() => { done.value = true; });   // 인터넷이 없으면 빈 칸으로 둔다
</script>

<template>
  <template v-if="photo">
    <img :src="photo.src" :alt="animal.name" @error="broken = true">
    <small v-if="photo.credit"><a v-if="photo.credit.url" :href="photo.credit.url" target="_blank" rel="noopener">{{ photo.credit.text }}</a><template v-else>{{ photo.credit.text }}</template></small>
  </template>
  <div v-else class="nophoto"><GroupIcon :grp="animal.grp" />{{ done ? '사진 없음' : '사진 불러오는 중' }}</div>
</template>
