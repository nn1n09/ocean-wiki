<script setup>
// 확대 지도가 있는 종은 확대 지도만, 나머지는 세계 지도를 보여 준다
import { meta, one } from '../lib/db';
const props = defineProps({ animal: Object });

const h = one('SELECT area, points, zoom, zoom_land, zoom_area FROM habitats WHERE animal_id=?', [props.animal.id]);
const zoom = h?.zoom ? JSON.parse(h.zoom) : null;
const [x, y, w, height] = zoom || [0, 4, 360, 168];
const left = px => (px - x) / w * 100;
const top = py => (py - y) / height * 100;
const inside = v => v >= 0 && v <= 100;

const land = !h ? '' : zoom ? h.zoom_land : meta('map_land');
const area = !h ? '' : zoom ? h.zoom_area : h.area;
const pins = h ? JSON.parse(h.points).map(([name, px, py]) => ({ name, x: left(px), y: top(py) })).filter(p => inside(p.x) && inside(p.y)) : [];
const seas = zoom ? [] : [['태평양', 205, 92], ['인도양', 108, 112], ['대서양', 344, 62]].map(([name, px, py]) => ({ name, x: left(px), y: top(py) }));
// 확대 지도는 위도에 맞춰 가로를 줄인다
const ratio = (zoom ? w * Math.cos((90 - y - height / 2) * Math.PI / 180) / height : w / height).toFixed(3);
const label = `${props.animal.name} 서식지 ${zoom ? '확대' : '세계'} 지도: ${props.animal.habitat}`;
const at = p => ({ left: p.x + '%', top: p.y + '%' });
</script>

<template>
  <template v-if="h">
    <div class="maps">
      <div class="map" :class="{ zoom }" role="img" :aria-label="label" :style="{ aspectRatio: ratio }">
        <svg :viewBox="`${x} ${y} ${w} ${height}`" preserveAspectRatio="none" aria-hidden="true"><path class="hab" :d="area"/><path class="land" :d="land"/></svg>
        <i v-for="s in seas" :key="s.name" class="sea" :style="at(s)">{{ s.name }}</i>
        <span v-for="p in pins" :key="p.name" class="pin" :class="{ left: p.x > 70 }" :style="at(p)"><b>{{ p.name }}</b></span>
      </div>
    </div>
    <p class="key">
      <span v-if="area"><i class="k-area"></i>서식 범위</span>
      <span v-if="pins.length"><i class="k-pin"></i>주요 지점: {{ pins.map(p => p.name).join(', ') }}</span>
      <span>직접 그린 대략적인 범위</span>
    </p>
  </template>
</template>
