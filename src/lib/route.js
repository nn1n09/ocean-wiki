// 주소의 # 뒤를 읽어 문서를 고른다. 예: #animals, #animal-8, #status-EN, #compare-27-28
import { ref } from 'vue';

let serial = 0;
function read() {
  const [name, ...rest] = location.hash.slice(1).split('-');
  return { name: name || 'home', arg: rest.join('-') || undefined, serial: ++serial };
}
export const route = ref(read());
export const search = q => { route.value = { name: 'search', arg: q, serial: ++serial }; };

addEventListener('hashchange', () => { route.value = read(); });
// 검색 화면에서 직전 문서의 링크를 누르면 주소가 그대로라 hashchange가 일어나지 않는다
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute('href') === location.hash) route.value = read();
});
