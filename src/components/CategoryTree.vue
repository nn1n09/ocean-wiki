<script setup>
// 자기 자신을 다시 부르며 하위 분류를 펼친다
defineProps({ nodes: Array, parent: Number });
</script>

<template>
  <ul class="tree">
    <li v-for="c in nodes.filter(n => n.parent_id === parent)" :key="c.id">
      <details v-if="nodes.some(n => n.parent_id === c.id)" open>
        <summary><a :href="`#category-${c.id}`">{{ c.name }}</a> <small>{{ c.n }}</small></summary>
        <CategoryTree :nodes="nodes" :parent="c.id" />
      </details>
      <span v-else class="leaf"><a :href="`#category-${c.id}`">{{ c.name }}</a> <small>{{ c.n }}</small></span>
    </li>
  </ul>
</template>
