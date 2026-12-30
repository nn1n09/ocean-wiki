<script setup>
// 해양위키 > 해양 동물 > 척추동물 > 포유류. 부모를 따라 맨 위까지 올라간다
import { rows } from '../lib/db';
const props = defineProps({ id: Number });
const path = rows(`WITH RECURSIVE up(id, parent_id, name, depth) AS (
    SELECT id, parent_id, name, 0 FROM categories WHERE id = ?
    UNION ALL
    SELECT c.id, c.parent_id, c.name, up.depth + 1 FROM up JOIN categories c ON c.id = up.parent_id
  ) SELECT id, name FROM up ORDER BY depth DESC`, [props.id]);
</script>

<template><template v-for="(c, i) in path" :key="c.id">{{ i ? ' > ' : '' }}<a :href="`#category-${c.id}`">{{ c.name }}</a></template></template>
