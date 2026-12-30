<script setup>
// 등급을 누르면 등급 설명 문서의 해당 항목으로 간다
import { LEVELS, RISK, STATUS } from '../lib/labels';
defineProps({ status: String });
</script>

<template>
  <a class="st" :class="status" :href="`#status-${LEVELS.includes(status) ? status : 'ETC'}`" :title="`${RISK[status]}. 눌러서 등급 설명 보기`">{{ status === 'MIX' ? '' : status }} {{ STATUS[status] }}</a>
</template>
