# 실행하고 고치는 방법

프로젝트 소개와 데이터베이스 설명은 [README.md](README.md)에 있습니다.

## 실행하기

[Node.js](https://nodejs.org) LTS를 설치한 뒤 이 폴더에서 실행합니다.

```bash
npm install
npm run dev
```

터미널에 나온 주소(보통 `http://localhost:5173`)를 엽니다. 끌 때는 `Ctrl + C`를 누릅니다.

설치 없이 보기만 하려면 `docs/index.html`을 더블클릭합니다.

## GitHub Pages에 올리기

1. `npm run build`를 실행하면 완성된 사이트가 `docs` 폴더에 만들어집니다. (처음 받은 파일에는 이미 들어 있습니다)
2. 이 폴더 **안의** 파일을 저장소에 올립니다. `node_modules`는 올리지 않습니다.
3. 저장소의 **Settings → Pages**에서 **Branch**를 `main`, 폴더를 `/docs`로 고르고 저장합니다.

`/ (root)`를 고르면 빈 화면이 나오니 꼭 `/docs`를 고르세요.

## 고치기

| 고칠 것 | 파일 | 고친 뒤 |
|---|---|---|
| 문서 본문 | `data/articles-*.md` | `npm run db` → `npm run build` |
| 사고 유형, 위치 | `data/incident-types.sql`, `data/incident-points.sql` | `npm run db` → `npm run build` |
| 본문 링크의 다른 이름 | `data/aliases.sql` | `npm run db` → `npm run build` |
| 등급, 신뢰도의 이름 | `data/codes.sql` | `npm run db` → `npm run build` |
| 분류 계층 | `data/categories.sql` | `npm run db` → `npm run build` |
| 등급, 숫자, 출처 | `data/seed.sql`, `data/seed-2.sql` | `npm run db` → `npm run build` |
| 화면 | `src/views`, `src/components` | `npm run build` |
| 디자인 | `src/style.css` | `npm run build` |
| 동물 사진 | `public/images/animals/번호.jpg` | `npm run build` |

`npm run db`에는 Python이 필요합니다. 사진 번호표는 `public/images/animals/사진 넣는 법.txt`에 있습니다.
`docs` 폴더는 빌드할 때마다 새로 만들어지므로 직접 고치지 마세요.

## 동물 사진

사진은 두 가지 방법으로 나옵니다.

1. `public/images/animals/번호.jpg`가 있으면 그 사진을 씁니다.
2. 없으면 방문자의 브라우저가 위키미디어 공용에서 자유 이용 사진을 가져옵니다. 작가와 사용 조건이 사진 아래에 나옵니다. 인터넷이 필요합니다.

인터넷이 느린 곳에서도 보이게 하려면 사진을 미리 내려받습니다.

```bash
npm run photos
npm run build
```

마음에 들지 않는 사진은 동물 번호를 적어 다른 사진으로 바꿉니다.

```bash
npm run photos -- 4 78 100
npm run build
```

직접 고른 사진을 쓰려면 같은 번호의 파일로 바꾸고 `credits.js`의 출처도 고칩니다.

## 폴더 구조

| 경로 | 내용 |
|---|---|
| `src/App.vue` | 전체 틀과 문서 고르기 |
| `src/views/` | 문서 종류별 화면 |
| `src/components/` | 표, 그래프, 지도, 각주 등 부품 |
| `src/lib/` | SQLite 읽기, 주소, 각주 번호 |
| `data/` | 데이터 원본 (SQL, 본문) |
| `build_db.py` | 원본을 `public/data/ocean.sqlite`로 만드는 도구 |
| `tools/make_maps.py` | 서식지 지도를 다시 만드는 도구 (육지 윤곽: Natural Earth) |
| `docs/` | 완성된 사이트 |
