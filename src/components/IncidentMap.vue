<script setup>
import { computed, ref } from 'vue';
import { meta } from '../lib/db';
const props = defineProps({ list: Array });

// 지도 좌표: x = 경도+30 (태평양이 가운데), y = 90-위도
const areas = {
  world: { name: '세계', land: 'map_land', view: [0, 4, 360, 140] },
  korea: { name: '한국 주변', land: 'map_land_korea', view: [152, 48.5, 13, 11] },
  europe: { name: '유럽', land: 'map_land_europe', view: null }
};
const area = ref('world');
const X = lon => (lon + 30 + 360) % 360, Y = lat => 90 - lat;
const map = computed(() => {
  const a = areas[area.value], europe = area.value === 'europe';
  const [x, y, w, h] = europe ? [12, 24, 50, 32] : a.view;
  const flat = area.value === 'world' ? 1 : Math.cos((90 - y - h / 2) * Math.PI / 180);
  const dots = props.list.filter(i => i.lat !== null)
    .map(i => ({ ...i, left: (X(i.lon) - x) / w * 100, top: (Y(i.lat) - y) / h * 100 }))
    .filter(d => d.left >= 0 && d.left <= 100 && d.top >= 0 && d.top <= 100);
  return { box: `${x} ${y} ${w} ${h}`, ratio: (w * flat / h).toFixed(3), land: meta(a.land), dots };
});
const unknown = computed(() => props.list.filter(i => i.lat === null).length);
const size = i => { const n = (i.dead || 0) + (i.missing || 0); return n >= 50 ? 'big' : n >= 10 ? 'mid' : ''; };
</script>

<template>
  <div class="switch" role="group" aria-label="지도 범위">
    <button v-for="(a, k) in areas" :key="k" type="button" :aria-pressed="area === k" @click="area = k">{{ a.name }}</button>
  </div>
  <div class="maps">
    <div class="map imap" :class="area" :style="{ aspectRatio: map.ratio }">
      <svg :viewBox="map.box" preserveAspectRatio="none" aria-hidden="true"><path class="land" :d="map.land" /></svg>
      <a v-for="d in map.dots" :key="d.id" class="dot" :class="[size(d), { left: d.left > 60 }]" :href="`#incident-${d.id}`" :style="{ left: d.left + '%', top: d.top + '%' }" :aria-label="d.title"><b>{{ d.title }}</b></a>
    </div>
  </div>
  <p class="key">
    <span>지도에 {{ map.dots.length }}건</span>
    <span>점이 클수록 사망·실종자가 많은 사건 (10명, 50명 기준)</span>
    <span v-if="unknown">위치를 알 수 없는 {{ unknown }}건 제외</span>
  </p>
  <p class="sub">영국과 한국의 사고를 많이 실어서 실제 발생 분포와 다릅니다. 위치는 대략입니다.</p>
</template>
