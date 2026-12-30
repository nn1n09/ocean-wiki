<script setup>
// 모든 문서의 틀: 제목, 분류, 목차, 접을 수 있는 문단
// sections: [{ id, title, paragraphs?, closed? }]. 내용은 id와 같은 이름의 슬롯에 넣는다
import { provide, ref } from 'vue';
import Paragraphs from './Paragraphs.vue';

const props = defineProps({ title: String, sections: Array, toc: { type: Boolean, default: true } });
document.title = `${props.title} - 해양위키`;

const root = ref(null);
const go = i => {
  const el = root.value.querySelectorAll(':scope > details.sec')[i];
  el.open = true;
  el.scrollIntoView({ behavior: 'smooth' });
};
provide('openNote', n => {
  const li = root.value.querySelector(`#fn${n}`);
  li.closest('details').open = true;
  root.value.querySelectorAll('.hit').forEach(x => x.classList.remove('hit'));
  li.classList.add('hit');
  li.scrollIntoView({ block: 'center' });
});
</script>

<template>
  <div ref="root">
    <h1>{{ title }}</h1>
    <p v-if="$slots.sub" class="sub"><slot name="sub" /></p>
    <div v-if="$slots.cat" class="cat">분류: <slot name="cat" /></div>
    <p class="disclaimer">이 위키에는 잘못된 내용이 있을 수 있습니다. 중요한 내용은 출처를 직접 확인하세요.</p>
    <slot name="info" />
    <p v-if="$slots.lead" class="lead"><slot name="lead" /></p>
    <div v-if="toc" class="toc">
      <b>목차</b>
      <ol><li v-for="(s, i) in sections" :key="s.id"><button type="button" @click="go(i)">{{ s.title }}</button></li></ol>
    </div>
    <details v-for="(s, i) in sections" :key="s.id" class="sec" :open="!s.closed" :data-key="s.id">
      <summary><h2><span class="n">{{ i + 1 }}.</span> {{ s.title }}</h2></summary>
      <slot :name="s.id" :section="s"><Paragraphs :list="s.paragraphs" /></slot>
    </details>
  </div>
</template>
