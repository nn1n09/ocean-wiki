<script setup>
import { rows } from '../lib/db';
const incidents = rows('SELECT id,title,date FROM incidents ORDER BY date DESC, id LIMIT 6');
const animals = rows("SELECT id,name,sci FROM animals WHERE status='CR'");
</script>

<template>
  <section>
    <h2>최근 사건/사고</h2>
    <ul><li v-for="i in incidents" :key="i.id"><a :href="`#incident-${i.id}`">{{ i.title }}</a><time>{{ i.date }}</time></li></ul>
  </section>
  <section>
    <h2>해양 동물</h2>
    <ul><li v-for="a in animals" :key="a.id"><a :href="`#animal-${a.id}`">{{ a.name }}</a><small><i>{{ a.sci }}</i></small></li></ul>
  </section>
</template>
