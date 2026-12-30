// 동물 사진. 내 파일이 있으면 그것을, 없으면 위키백과의 대표 사진을 쓴다
// 자유롭게 쓸 수 있는 사진만 고르고 작가와 사용 조건을 함께 가져온다
// 화면과 내려받기 도구(scripts/download-photos.js)가 같이 쓴다
const TITLES = {   // 학명으로 문서를 찾기 어려운 동물의 영어 위키백과 제목
  17: 'Giant oceanic manta ray', 25: 'Scleractinia', 31: 'Narrow-ridged finless porpoise', 57: "Bryde's whale",
  73: 'Pacific white-sided dolphin', 99: 'Chinstrap penguin', 114: 'Yellow-bellied sea snake', 125: 'Megamouth shark',
  127: 'Zebra shark', 128: 'Reef manta ray', 140: 'Humpback anglerfish', 144: 'Mimic octopus'
};
// 대표 사진이 없거나 알아보기 어려운 동물에 직접 고른 위키미디어 공용 파일. 앞에서부터 쓸 수 있는 것을 고른다
const FILES = {
  4: ['File:Vaquita4 Olson NOAA.jpg', 'File:Vaquita6 Olson NOAA.jpg', 'File:Vaquita2 Olson NOAA.jpg'],
  78: ['File:FMIB 34085 Kogia breviceps, (Blainville) Gray Pygmy Sperm Whale.jpeg', 'File:Kogia breviceps.jpg'],   // 살아 있는 모습의 자유 사진이 드물어 도감 그림을 쓴다
  100: ['File:Brown Bluff-2016-Tabarin Peninsula–Gentoo penguin (Pygoscelis papua) 03.jpg', 'File:Gentoo Penguin Colony (16048405889).jpg']
};
const chunks = (list, n) => Array.from({ length: Math.ceil(list.length / n) }, (_, i) => list.slice(i * n, i * n + n));
const plain = html => (html || '').replace(/<[^>]*>/g, '').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

// 제목 여러 개를 한 번에 묻고 { 물어본 제목: 결과 }로 돌려준다
async function ask(host, titles, params) {
  const found = {};
  for (const part of chunks([...new Set(titles)], 25)) {
    const query = new URLSearchParams({ action: 'query', format: 'json', formatversion: 2, origin: '*', titles: part.join('|'), ...params });
    const r = await fetch(`https://${host}/w/api.php?${query}`);
    if (!r.ok) throw new Error(`${host} ${r.status}`);
    const { normalized = [], redirects = [], pages = [] } = (await r.json()).query || {};
    const step = new Map([...normalized, ...redirects].map(x => [x.from, x.to])), page = new Map(pages.map(p => [p.title, p]));
    for (const t of part) {
      let name = t;
      for (let i = 0; i < 4 && step.has(name); i++) name = step.get(name);
      found[t] = page.get(name);
    }
  }
  return found;
}

const infoOf = titles => ask('commons.wikimedia.org', titles, { prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: 500 });
function toPhoto(info) {
  const m = info.extmetadata || {};
  return { src: info.thumburl, credit: {
    text: `사진: ${plain(m.Artist?.value).slice(0, 80) || '작가 미상'}, ${plain(m.LicenseShortName?.value) || '사용 조건은 원본 참고'} (위키미디어 공용)`, url: info.descriptionurl
  } };
}

// avoid: { 번호: 쓰지 않을 사진의 주소 }
export async function findPhotos(animals, avoid = {}) {
  const photos = {}, picked = animals.filter(a => FILES[a.id]);
  if (picked.length) {
    const files = await infoOf(picked.flatMap(a => FILES[a.id]));
    for (const a of picked) {
      const info = FILES[a.id].map(t => files[t]?.imageinfo?.[0]).find(i => i && i.descriptionurl !== avoid[a.id]);
      if (info) photos[a.id] = toPhoto(info);
    }
  }
  for (const titleOf of [a => TITLES[a.id] || a.sci, a => TITLES[a.id] && a.sci]) {
    const left = animals.filter(a => !photos[a.id] && titleOf(a));
    if (!left.length) continue;
    const pages = await ask('en.wikipedia.org', left.map(titleOf), { redirects: 1, prop: 'pageimages', piprop: 'name', pilicense: 'free', pilimit: 25 });
    const fileOf = a => pages[titleOf(a)]?.pageimage && `File:${pages[titleOf(a)].pageimage}`;
    const files = await infoOf(left.map(fileOf).filter(Boolean));
    for (const a of left) {
      const info = files[fileOf(a)]?.imageinfo?.[0];
      if (info) photos[a.id] = toPhoto(info);
    }
  }
  return photos;
}
