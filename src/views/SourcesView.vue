<script setup>
import WikiArticle from '../components/WikiArticle.vue';
import SourceItem from '../components/SourceItem.vue';
import { rows } from '../lib/db';
import { GRADE } from '../lib/labels';

defineProps({ arg: String });
const unchecked = rows(`SELECT name FROM animals a WHERE NOT EXISTS
  (SELECT 1 FROM refs r WHERE r.entity='animal' AND r.entity_id=a.id AND r.field='status') ORDER BY id`).map(a => a.name).join(', ');
const lists = Object.fromEntries(Object.keys(GRADE).map(g => [g, []]));
for (const s of rows('SELECT id, title, publisher, url, published, grade FROM sources ORDER BY grade, publisher')) lists[s.grade].push(s);
const sections = [{ id: 'rules', title: '편집 원칙' }, { id: 'reading', title: '본문을 읽는 법' }, ...Object.keys(GRADE).map(g => ({ id: g, title: `신뢰도 ${g}: ${GRADE[g]}` }))];
</script>

<template>
  <WikiArticle title="출처와 편집 원칙" :sections="sections">
    <template #cat><a href="#home">해양위키</a></template>
    <template #rules>
      <p>기본적으로 2021~2026년에 발행된 자료를 씁니다. 상시 갱신되거나 게시일이 없는 웹페이지는 그렇게 표시했습니다. 생김새나 습성처럼 잘 변하지 않는 내용은 게시일이 없는 기관 페이지와 오래된 도감도 썼습니다. 발행은 최근이지만 근거 조사가 오래된 경우에는 문서 맨 아래 “출처와 참고”에 적었습니다.</p>
      <p>출처마다 신뢰도를 매겼습니다. A는 공식기관·국제기구·학술 자료, B는 언론·전문매체·단체, C는 위키나 개인·정리 사이트입니다. C 자료만 있는 내용은 원문을 확인한 뒤 인용하세요. 자세한 뜻은 <a href="#reliability">출처 신뢰도 등급</a> 문서에 있습니다.</p>
    </template>
    <template #reading>
      <p>통계와 번호가 붙은 문장, 사건의 날짜와 장소, 인명 피해는 출처를 확인했습니다. 번호가 없는 생태 설명과 여담, 사건의 자세한 경과와 배경은 널리 알려진 일반 지식을 함께 써서 정리한 것입니다. 과제에 인용할 때는 도감이나 백과사전으로 한 번 더 확인하세요.</p>
      <p>다음 동물의 IUCN 등급은 이번에 원문을 직접 확인하지 못했습니다: {{ unchecked }}</p>
      <p>서식지 지도는 서식지 설명을 바탕으로 직접 그린 대략적인 범위이며 IUCN 공식 경계가 아닙니다. 육지 윤곽은 Natural Earth 자료입니다.</p>
    </template>
    <template v-for="(list, g) in lists" :key="g" #[g]>
      <ul class="fn"><li v-for="s in list" :key="s.id"><SourceItem :source="s" grade /></li></ul>
    </template>
  </WikiArticle>
</template>
