<script setup>
import { reactive, watchEffect } from 'vue';
import GroupIcon from './GroupIcon.vue';
import { loadPhotos, photos } from '../lib/photoStore';
import { STATUS } from '../lib/labels';
const props = defineProps({ list: Array });
const broken = reactive(new Set());
watchEffect(() => { loadPhotos(props.list).catch(() => {}); });   // 여러 종의 사진을 묶어서 한 번에 찾는다
</script>

<template>
  <div class="cards">
    <a v-for="a in list" :key="a.id" :href="`#animal-${a.id}`">
      <span class="pic">
        <img v-if="photos[a.id] && !broken.has(a.id)" :src="photos[a.id].src" alt="" loading="lazy" @error="broken.add(a.id)">
        <GroupIcon v-else :grp="a.grp" />
      </span>
      <b>{{ a.name }}</b>
      <span class="meta">{{ a.grp }} <span class="st" :class="a.status" :title="STATUS[a.status]">{{ a.status === 'MIX' ? STATUS.MIX : a.status }}</span></span>
    </a>
  </div>
  <p v-if="!list.length">조건에 맞는 문서가 없습니다.</p>
</template>
