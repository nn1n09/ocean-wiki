<script setup>
// 최근 10년 개체 수 그래프. 화면 너비에 맞춰 다시 그린다
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { fmt } from '../lib/labels';
const props = defineProps({ points: Array, label: String });

const box = ref(null), W = ref(0);
let watcher;
onMounted(() => { watcher = new ResizeObserver(() => { W.value = box.value?.clientWidth || 0; }); watcher.observe(box.value); });
onBeforeUnmount(() => watcher.disconnect());

const H = 270, L = 12, R = 12, T = 30, B = 30, PAD = 24;
const short = n => (n >= 100000 ? (n / 10000).toFixed(1).replace('.0', '') + '만' : fmt(n));

const chart = computed(() => {
  const pts = props.points, first = Math.min(2016, pts[0].year), last = 2026;
  const max = Math.max(...pts.map(p => Math.max(p.value ?? 0, p.hi ?? 0))) * 1.08;
  const x = v => L + PAD + (v - first) / (last - first) * (W.value - L - R - PAD * 2);
  const y = v => H - B - v / max * (H - T - B);
  const line = pts.filter(p => p.value !== null && !p.other);
  const step = Math.ceil((last - first + 1) / Math.max(4, Math.floor((W.value - 40) / 46)));
  const years = [];
  for (let k = last; k >= first; k -= step) years.push({ k, x: x(k) });
  return {
    base: y(0), years,
    lines: line.slice(1).map((p, i) => ({ x1: x(line[i].year), y1: y(line[i].value), x2: x(p.year), y2: y(p.value), gap: p.year - line[i].year > 1 })),
    marks: pts.map(p => {
      const i = line.indexOf(p);
      const valley = i > 0 && i < line.length - 1 && p.value < line[i - 1].value && p.value < line[i + 1].value;
      return {
        ...p, x: x(p.year),
        y: p.value === null ? null : y(p.value), hiY: p.hi === null ? null : y(p.hi), loY: p.lo === null ? null : y(p.lo),
        textY: valley ? y(p.lo ?? p.value) + 20 : y(p.hi ?? p.value) - 9,   // 골짜기에서는 선과 겹치지 않게 아래에 적는다
        text: p.value === null ? `${p.lo}~${p.hi}` : short(p.value)
      };
    })
  };
});
</script>

<template>
  <div id="trend" ref="box" role="img" :aria-label="label">
    <svg v-if="W" :width="W" :height="H" aria-hidden="true">
      <line class="base" :x1="L" :x2="W - R" :y1="chart.base" :y2="chart.base"/>
      <text v-for="t in chart.years" :key="t.k" class="yr" :x="t.x" :y="H - 9">{{ t.k }}</text>
      <line v-for="(l, i) in chart.lines" :key="i" class="ln" :class="{ gap: l.gap }" :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2"/>
      <template v-for="(m, i) in chart.marks" :key="i">
        <rect v-if="m.value === null" class="rng" :x="m.x - 7" width="14" rx="3" :y="m.hiY" :height="m.loY - m.hiY"/>
        <template v-else>
          <line v-if="m.lo !== null" class="ci" :x1="m.x" :x2="m.x" :y1="m.loY" :y2="m.hiY"/>
          <circle :class="m.other ? 'oth' : 'dot'" :cx="m.x" :cy="m.y" r="4.5"/>
        </template>
        <text :x="m.x" :y="m.textY">{{ m.text }}</text>
      </template>
    </svg>
  </div>
</template>
