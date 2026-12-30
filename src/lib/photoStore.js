// 찾은 사진을 기억해 두고 카드 목록과 동물 문서가 함께 쓴다
import { reactive } from 'vue';
import { findPhotos } from './photos';

export const photos = reactive({});   // 번호: { src, credit }. 찾지 못했으면 null
const local = __LOCAL_PHOTOS__;       // public/images/animals에 있는 파일 (vite.config.js가 넣는다)

export async function loadPhotos(animals) {
  const left = animals.filter(a => !(a.id in photos));
  for (const a of left) {
    if (!local[a.id]) continue;
    const c = (window.PHOTO_CREDITS || {})[a.id];
    photos[a.id] = { src: `images/animals/${local[a.id]}`, credit: typeof c === 'string' ? { text: c } : c };
  }
  const remote = left.filter(a => !(a.id in photos));
  if (!remote.length) return;
  const found = await findPhotos(remote);
  for (const a of remote) photos[a.id] = found[a.id] || null;
}
