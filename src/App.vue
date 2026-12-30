<script setup>
import { computed, nextTick, ref, watch } from 'vue';
import TopBar from './components/TopBar.vue';
import SideBar from './components/SideBar.vue';
import HomeView from './views/HomeView.vue';
import IncidentsView from './views/IncidentsView.vue';
import IncidentView from './views/IncidentView.vue';
import AnimalsView from './views/AnimalsView.vue';
import AnimalView from './views/AnimalView.vue';
import CategoryView from './views/CategoryView.vue';
import CompareView from './views/CompareView.vue';
import LitterView from './views/LitterView.vue';
import StatusView from './views/StatusView.vue';
import ReliabilityView from './views/ReliabilityView.vue';
import SourcesView from './views/SourcesView.vue';
import SearchView from './views/SearchView.vue';
import NotFoundView from './views/NotFoundView.vue';
import { meta, one, openDb } from './lib/db';
import { loadLabels } from './lib/labels';
import { route } from './lib/route';

const views = {
  home: HomeView, incidents: IncidentsView, animals: AnimalsView, litter: LitterView, categories: CategoryView, compare: CompareView,
  status: StatusView, reliability: ReliabilityView, sources: SourcesView, search: SearchView
};
const state = ref('loading'), main = ref(null);

const exists = (table, id) => one(`SELECT id FROM ${table} WHERE id=?`, [id ?? null]);
const view = computed(() => {
  const { name, arg } = route.value;
  if (name === 'incident') return exists('incidents', arg) ? IncidentView : NotFoundView;
  if (name === 'category') return exists('categories', arg) ? CategoryView : NotFoundView;
  if (name === 'animal') return exists('animals', arg) ? AnimalView : NotFoundView;
  return Object.hasOwn(views, name) ? views[name] : NotFoundView;
});
const showAnchor = () => {   // 예: #status-EN은 EN 문단으로 내려간다
  const { arg } = route.value;
  if (arg) main.value.querySelector(`[data-key="${CSS.escape(arg)}"]`)?.scrollIntoView();
};
watch(route, async () => {
  await nextTick();
  scrollTo(0, 0);
  main.value.focus({ preventScroll: true });
  showAnchor();
});

openDb().then(async () => {
  loadLabels();
  state.value = 'ready';
  await nextTick();
  showAnchor();
}).catch(e => { console.error(e); state.value = 'error'; });
</script>

<template>
  <a class="skip" href="#content" @click.prevent="main.focus()">본문으로 건너뛰기</a>
  <TopBar />
  <div class="wrap">
    <main id="content" ref="main" tabindex="-1">
      <component :is="view" v-if="state === 'ready'" :key="route.serial" :arg="route.arg" />
      <template v-else-if="state === 'error'"><h1>문서를 불러오지 못했습니다</h1><p>data 폴더와 vendor 폴더가 index.html과 같은 위치에 올라가 있는지 확인하세요.</p></template>
      <p v-else>문서를 불러오는 중입니다.</p>
    </main>
    <aside id="side" aria-label="최근 문서"><SideBar v-if="state === 'ready'" /></aside>
  </div>
  <footer><p v-if="state === 'ready'" id="foot">{{ meta('as_of') }} 기준으로 정리했습니다. 등급은 {{ meta('redlist') }}을 따릅니다.</p></footer>
</template>
