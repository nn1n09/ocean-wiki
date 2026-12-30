<script setup>
import WikiArticle from '../components/WikiArticle.vue';
import Cite from '../components/Cite.vue';
import GradeBadge from '../components/GradeBadge.vue';
import References from '../components/References.vue';
import { rows } from '../lib/db';
import { useFootnotes } from '../lib/footnotes';
import { LEVELS, RISK, STATUS } from '../lib/labels';

defineProps({ arg: String });
const notes = useFootnotes('guide');
const cite = { intro: notes.cite(1, 'intro'), criteria: notes.cite(1, 'criteria'), nt: notes.cite(1, 'nt') };
const criteria = {   // [최근 감소율, 성숙 개체 수, 멸종 확률]
  CR: ['80% 이상', '50마리 미만', '10년 또는 3세대 안에 50% 이상'],
  EN: ['50% 이상', '250마리 미만', '20년 또는 5세대 안에 20% 이상'],
  VU: ['30% 이상', '1,000마리 미만', '100년 안에 10% 이상']
};
const text = {
  CR: '야생에서 완전히 사라지기 직전 단계입니다. 남은 개체가 수십 마리뿐인 종도 있고, 수는 더 많아도 짧은 기간에 대부분이 사라진 종도 있습니다.',
  EN: '멸종 위험이 매우 높은 단계입니다. 개체 수가 많아 보여도 줄어드는 속도가 빠르면 이 등급을 받습니다. 남극물개는 약 94만 마리가 남았지만 절반 넘게 줄어 EN입니다.',
  VU: '위협 범주의 첫 단계입니다. 지금 원인을 막지 못하면 EN으로 올라갈 수 있습니다.',
  NT: '위협 범주의 기준에는 미치지 않지만 가까워진 상태입니다. 정해진 수치 기준은 없고 평가자가 추세를 보고 판단합니다.',
  LC: '널리 살고 수가 충분한 종입니다. 다만 “줄지 않는다”거나 “보호가 필요 없다”는 뜻은 아닙니다. 지역 집단은 위험할 수 있습니다.'
};
const members = Object.fromEntries(LEVELS.map(k => [k, []]));   // 등급마다 묻지 않고 한 번에 읽어 나눈다
for (const a of rows('SELECT status, id, name FROM animals ORDER BY status, id')) members[a.status]?.push(a);
const others = [
  ['EX 절멸', '마지막 개체까지 사라짐'], ['EW 야생절멸', '동물원 등 사육 상태로만 살아 있음'],
  ['DD 정보부족', '자료가 모자라 평가할 수 없음. 안전하다는 뜻이 아님'], ['NE 미평가', '아직 평가하지 않음']
];
const sections = [
  { id: 'overview', title: '한눈에 보기' }, ...LEVELS.map(k => ({ id: k, title: `${k} (${STATUS[k]})` })),
  { id: 'ETC', title: '그 밖의 등급' }, { id: 'caution', title: '주의할 점' }, { id: 'refs', title: '각주' }
];
</script>

<template>
  <WikiArticle title="멸종 위기 등급" :sections="sections">
    <template #sub>IUCN 적색목록 기준</template>
    <template #cat><a href="#animals">해양 동물</a></template>
    <template #lead>세계자연보전연맹(IUCN)이 종마다 야생에서 멸종할 위험을 평가해 매기는 등급입니다.<Cite :n="cite.intro" /> 이 위키의 동물 등급은 모두 이 기준을 따릅니다.</template>
    <template #overview>
      <p>위로 갈수록 위험합니다. CR, EN, VU 세 등급을 묶어 “멸종 위협 범주”라고 부릅니다.</p>
      <ol class="ladder">
        <li v-for="(k, i) in LEVELS" :key="k">
          <span class="lv" :aria-label="`위험도 5단계 중 ${5 - i}`"><i v-for="n in 5" :key="n" :class="n <= 5 - i ? ['on', k] : null"></i></span>
          <GradeBadge :status="k" /><span>{{ RISK[k] }}</span>
        </li>
      </ol>
    </template>
    <template v-for="k in LEVELS" :key="k" #[k]>
      <p>{{ text[k] }}<Cite v-if="k === 'NT'" :n="cite.nt" /></p>
      <template v-if="criteria[k]">
        <div class="scroll"><table>
          <thead><tr><th>기준</th><th>{{ k }}에 해당하는 값</th></tr></thead>
          <tbody>
            <tr><td>10년 또는 3세대 동안의 감소</td><td>{{ criteria[k][0] }}</td></tr>
            <tr><td>남은 성숙 개체 수</td><td>{{ criteria[k][1] }}</td></tr>
            <tr><td>계산된 멸종 확률</td><td>{{ criteria[k][2] }}</td></tr>
          </tbody>
        </table></div>
        <p>하나만 충족해도 이 등급이 됩니다.<Cite :n="cite.criteria" /></p>
      </template>
      <p>이 위키의 {{ k }} 동물: <template v-for="(a, i) in members[k]" :key="a.id">{{ i ? ', ' : '' }}<a :href="`#animal-${a.id}`">{{ a.name }}</a></template><template v-if="!members[k].length">없음</template></p>
    </template>
    <template #ETC>
      <div class="scroll"><table><tbody><tr v-for="[name, meaning] in others" :key="name"><td><b>{{ name }}</b></td><td>{{ meaning }}</td></tr></tbody></table></div>
      <p>조초산호처럼 여러 종을 묶은 문서에는 종마다 등급이 달라 “종별 상이”라고 적었습니다.</p>
    </template>
    <template #caution>
      <p class="note">표의 수치는 이해를 돕기 위해 줄인 것입니다. 실제 평가에는 분포 면적 등의 기준과 세부 조건이 더 있고, 감소 원인이 이미 사라진 경우에는 더 높은 감소율(CR 90%, EN 70%, VU 50%)을 적용합니다.</p>
      <p>세계 등급과 국내 법정 등급은 따로 정합니다. 점박이물범은 세계 등급이 LC이지만 국내에서는 멸종위기 야생생물 I급입니다.</p>
    </template>
    <template #refs><References :sources="notes.sources()" /></template>
  </WikiArticle>
</template>
