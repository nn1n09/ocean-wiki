<script setup>
import { computed, ref } from 'vue';
import { route, search } from '../lib/route';

const menu = [['incidents', '사건/사고'], ['animals', '해양 동물'], ['litter', '해양 쓰레기'], ['categories', '분류'], ['sources', '출처']];
const parent = { incident: 'incidents', animal: 'animals', status: 'animals', compare: 'animals', category: 'categories', reliability: 'sources' };
const current = computed(() => parent[route.value.name] || route.value.name);

const q = ref('');
const submit = () => { if (q.value.trim()) search(q.value.trim()); };

const html = document.documentElement;
let saved;
try { saved = localStorage.getItem('theme'); } catch {}
html.dataset.theme = saved || html.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
function toggleTheme() {
  html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', html.dataset.theme); } catch {}
}
</script>

<template>
  <header class="top">
    <div class="top-in">
      <a class="logo" href="#home">해양위키</a>
      <nav aria-label="주 메뉴">
        <a v-for="[id, name] in menu" :key="id" :href="`#${id}`" :class="{ on: current === id }" :aria-current="current === id ? 'page' : null">{{ name }}</a>
      </nav>
      <form id="search" role="search" @submit.prevent="submit">
        <input v-model="q" type="search" name="q" placeholder="문서 검색" aria-label="문서 검색" autocomplete="off">
        <button>검색</button>
      </form>
      <button id="theme" type="button" aria-label="밝은 화면과 어두운 화면 전환" title="밝은 화면과 어두운 화면 전환" @click="toggleTheme">
        <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5"/></svg>
        <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7z"/></svg>
      </button>
    </div>
  </header>
</template>
