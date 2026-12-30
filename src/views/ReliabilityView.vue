<script setup>
import WikiArticle from '../components/WikiArticle.vue';
import { rows } from '../lib/db';
import { GRADE } from '../lib/labels';

defineProps({ arg: String });
const counts = Object.fromEntries(rows('SELECT grade, COUNT(*) n FROM sources GROUP BY grade').map(r => [r.grade, r.n]));
const grades = {
  A: { text: '정부, 국제기구, 학술지처럼 직접 조사했거나 공식 책임을 지는 곳의 자료입니다.', example: 'IUCN, 국제포경위원회, 학술 논문', use: '그대로 인용해도 좋습니다. 조사 연도는 확인하세요.' },
  B: { text: '취재나 전문성을 갖춘 언론, 전문매체, 보호단체의 자료입니다.', example: '일간지와 방송, 해운 전문지, 환경단체', use: '중요한 숫자는 다른 매체나 공식 발표와 비교하세요.' },
  C: { text: '누구나 고칠 수 있거나, 다른 자료를 옮겨 정리한 곳의 자료입니다.', example: '위키백과, 개인 블로그, 동물 정보 사이트', use: '실마리로만 쓰고 원문을 찾아 확인한 뒤 인용하세요.' }
};
const sections = [...Object.keys(grades).map(g => ({ id: g, title: `신뢰도 ${g} (${GRADE[g]})` })), { id: 'caution', title: '주의할 점' }];
</script>

<template>
  <WikiArticle title="출처 신뢰도 등급" :sections="sections">
    <template #cat><a href="#sources">출처</a></template>
    <template #lead>출처 목록에 붙은 “신뢰도 A, B, C”의 뜻입니다. 공인된 등급이 아니라 이 위키가 자체적으로 정한 구분입니다.</template>
    <template v-for="(d, g) in grades" :key="g" #[g]>
      <p>{{ d.text }}</p>
      <div class="scroll"><table><tbody>
        <tr><th>예</th><td>{{ d.example }}</td></tr>
        <tr><th>쓰는 법</th><td>{{ d.use }}</td></tr>
        <tr><th>이 위키의 출처</th><td>{{ counts[g] }}개</td></tr>
      </tbody></table></div>
    </template>
    <template #caution>
      <p class="note">등급은 출처의 성격을 나타낼 뿐, 개별 내용이 맞다는 보증은 아닙니다. A 자료도 오래됐을 수 있고 C 자료도 정확할 수 있습니다.</p>
      <p>출처별 등급과 전체 목록은 <a href="#sources">출처</a> 문서에 있습니다.</p>
    </template>
  </WikiArticle>
</template>
