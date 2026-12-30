<script setup>
defineProps({ list: Array });
</script>

<template>
  <p><template v-for="(m, i) in list" :key="m.entity + m.id">{{ i ? ', ' : '' }}<a :href="m.entity === 'litter' ? '#litter' : `#${m.entity}-${m.id}`">{{ m.title }}</a></template></p>
</template>
