# 해양위키

바다에서 일어난 사건사고, 바다에 사는 동물, 바다에 버려진 쓰레기를 출처와 함께 정리한 위키입니다. 기준일은 2026년 12월 28일입니다.

서버 없이 **SQLite 파일을 브라우저에서 직접 조회**합니다.

| 내용 | 양 |
|---|---|
| 해양 동물 | 150종 (서식지 지도, 먹이, 멸종 위기 등급, 개체 수) |
| 사건/사고 | 124건 (2021~2026년) |
| 해양 쓰레기 | 품목·재질·위치별 비율, 연도별 수거량 |
| 출처 | 286개 (신뢰도 A, B, C로 구분) |

## 주요 기능

- **분류:** 해양위키 > 해양 동물 > 척추동물 > 포유류처럼 단계별로 찾기
- **문서 연결:** 본문의 이름을 누르면 그 문서로 이동하고, 거꾸로 "이 문서를 언급한 문서"도 보기
- **사건 지도:** 지역, 연도, 사고 유형으로 거르고 지도에서 고르기
- **동물 비교:** 두 종의 등급, 개체 수, 먹이, 서식지를 나란히 보기
- **각주와 신뢰도:** 문장마다 출처 번호를 달고 출처의 신뢰도를 구분

## 기술

| 구분 | 사용한 것 |
|---|---|
| 화면 | Vue 3, Vite |
| 데이터베이스 | SQLite, [sql.js](https://github.com/sql-js/sql.js) (브라우저에서 실행되는 SQLite) |
| 데이터 만들기 | Python 표준 라이브러리 (`build_db.py`) |
| 배포 | GitHub Pages |

```mermaid
flowchart LR
  A["data/*.sql<br>data/*.md"] -->|build_db.py| B[(ocean.sqlite)]
  B -->|처음 한 번 내려받기| C[sql.js]
  C -->|SQL 결과| D[Vue 화면]
```

---

# 데이터베이스

- [1. 표의 관계](#1-표의-관계)
- [2. 표 설명](#2-표-설명)
- [3. 설계에서 정한 것](#3-설계에서-정한-것)
- [4. 주요 SQL](#4-주요-sql)
- [5. 인덱스](#5-인덱스)
- [6. 조회 횟수 줄이기](#6-조회-횟수-줄이기)
- [7. 한계](#7-한계)

## 1. 표의 관계

```mermaid
erDiagram
  categories ||--o{ categories : "상위 분류"
  categories ||--o{ animals : "분류"
  categories ||--o{ incidents : "분류"
  categories ||--o{ litter_sets : "분류"
  common_codes ||--o{ animals : "IUCN_STATUS"
  common_codes ||--o{ sources : "SOURCE_GRADE"
  animals ||--|| habitats : "서식지 지도"
  animals ||--o| trends : "10년 변화"
  trends ||--o{ trend_points : "연도별 값"
  incidents ||--o{ incident_type_map : ""
  incident_types ||--o{ incident_type_map : ""
  incidents ||--o| incident_points : "지도 위치"
  litter_sets ||--o{ litter_items : "항목별 비율"
  sources ||--o{ refs : "출처"
  aliases ||--o{ links : "본문에 나온 이름"

  categories {
    INTEGER id PK
    INTEGER parent_id FK
    TEXT name
  }
  common_codes {
    TEXT group_code PK
    TEXT code PK
    TEXT name
    TEXT note
    INTEGER sort_order
  }
  animals {
    INTEGER id PK
    TEXT name
    TEXT sci
    INTEGER category_id FK
    TEXT status FK
    TEXT population
  }
  incidents {
    INTEGER id PK
    TEXT date
    TEXT title
    INTEGER category_id FK
    INTEGER dead
    INTEGER missing
  }
  incident_type_map {
    INTEGER incident_id PK
    INTEGER ord PK
    INTEGER type_id FK
  }
  refs {
    TEXT entity PK
    INTEGER entity_id PK
    TEXT field PK
    TEXT source_id PK
  }
  links {
    TEXT from_entity PK
    INTEGER from_id PK
    TEXT term PK
    TEXT to_entity
    INTEGER to_id
  }
```

`sections`(본문), `refs`(각주), `links`(문서 연결)는 동물, 사건, 쓰레기 문서가 함께 씁니다. 그래서 문서의 종류(`entity`)와 번호(`entity_id`)를 같이 저장합니다.

## 2. 표 설명

| 표 | 행 | 역할 |
|---|---:|---|
| `common_codes` | 11 | 등급과 신뢰도의 이름, 설명, 순서 |
| `categories` | 20 | 분류 계층 |
| `animals` | 150 | 동물의 학명, 등급, 개체 수, 서식지, 먹이 |
| `habitats` | 150 | 서식지 지도의 SVG 경로 |
| `trends` | 10 | 최근 10년 개체 수 변화의 제목과 단위 |
| `trend_points` | 45 | 연도별 값과 추정 범위 |
| `incidents` | 124 | 사건의 날짜, 장소, 인명 피해 |
| `incident_types` | 20 | 사고 유형 이름 |
| `incident_type_map` | 164 | 사건과 유형의 연결 (다대다) |
| `incident_points` | 124 | 사건의 위도와 경도 |
| `litter_sets` | 3 | 쓰레기 통계의 제목과 기준 |
| `litter_items` | 23 | 항목별 양과 비율 |
| `litter_yearly` | 5 | 한국의 연도별 수거량 |
| `litter_decay` | 9 | 부서지는 데 걸리는 시간 |
| `vessel_yearly` | 5 | 국내 어선사고 통계 |
| `sections` | 957 | 문서 본문의 문단 |
| `sources` | 286 | 출처의 제목, 주소, 신뢰도 |
| `refs` | 541 | 어느 문서의 어느 항목이 어느 출처에 근거하는지 |
| `aliases` | 168 | 링크를 달 이름 |
| `links` | 133 | 문서 사이의 연결 |
| `meta` | 5 | 기준일과 지도 배경 |

뷰는 네 개입니다.

| 뷰 | 역할 |
|---|---|
| `animal_list` | 동물 목록. 분류 이름을 붙이고 긴 본문 열은 뺀다 |
| `incident_list` | 사건 목록. 지역 이름과 `전복·침몰` 같은 유형 글자를 붙인다 |
| `category_paths` | 분류마다 맨 위부터의 경로와 깊이 |
| `category_counts` | 분류마다 하위 분류까지 더한 항목 수 |

## 3. 설계에서 정한 것

### 3-1. 계층은 인접 목록으로 저장

각 분류는 자기 부모의 번호만 가집니다. 맨 위 분류의 `parent_id`는 `NULL`입니다.

```sql
CREATE TABLE categories (
  id INTEGER PRIMARY KEY,
  parent_id INTEGER REFERENCES categories(id),
  name TEXT NOT NULL,
  CHECK (parent_id <> id),
  UNIQUE (parent_id, name)
);
```

```
해양위키
├ 사건/사고 ─ 국내, 해외
├ 해양 동물
│  ├ 척추동물 ─ 포유류, 조류, 파충류, 어류
│  └ 무척추동물 ─ 절지동물(갑각류, 협각류), 극피동물, 자포동물, 연체동물
└ 해양 쓰레기 ─ 세계, 한국
```

| 방식 | 저장하는 것 | 장점 | 단점 |
|---|---|---|---|
| **인접 목록 (사용)** | 부모 번호 | 단순하고, 분류를 옮길 때 한 줄만 고친다 | 하위 전체를 찾으려면 재귀가 필요하다 |
| 폐쇄 테이블 | 모든 조상-자손 쌍 | 재귀 없이 찾는다 | 표가 늘고, 옮길 때 여러 줄을 고친다 |

분류가 20개, 깊이가 최대 5단계라 재귀 비용이 작습니다. 그래서 단순한 인접 목록을 골랐습니다.

### 3-2. 등급과 신뢰도는 공통 코드 테이블로 관리

`CR`, `A` 같은 코드의 이름과 설명을 한 표에 모았습니다. 이름을 바꿀 때 화면 코드를 고치지 않아도 됩니다.

```sql
CREATE TABLE common_codes (
  group_code TEXT NOT NULL,
  code       TEXT NOT NULL,
  name       TEXT NOT NULL,
  note       TEXT,
  sort_order INTEGER NOT NULL,
  PRIMARY KEY (group_code, code),
  UNIQUE (group_code, sort_order)
) WITHOUT ROWID;
```

공통 코드 테이블에는 약점이 있습니다. 여러 종류의 코드가 섞여 있어, 평범한 외래 키로는 동물 등급에 출처 신뢰도 `A`가 들어가는 실수를 막지 못합니다. 그래서 **값이 고정된 생성 열**을 두고 두 열을 묶어 외래 키를 걸었습니다.

```sql
-- animals 표의 일부
status       TEXT NOT NULL,
status_group TEXT GENERATED ALWAYS AS ('IUCN_STATUS') VIRTUAL,
FOREIGN KEY (status_group, status) REFERENCES common_codes(group_code, code)
```

```
UPDATE animals SET status = 'VU' WHERE id = 1;   -- 성공
UPDATE animals SET status = 'A'  WHERE id = 1;   -- FOREIGN KEY constraint failed
```

`VIRTUAL` 열은 읽을 때 계산되므로 파일 크기를 늘리지 않습니다. SQLite는 `PRAGMA foreign_keys = ON`일 때만 외래 키를 검사하며, `build_db.py`가 데이터를 넣기 전에 켭니다.

분류와 사고 유형은 공통 코드에 넣지 않았습니다. 분류에는 부모-자식 관계가 있고, 사고 유형은 사건과 다대다로 이어지기 때문입니다.

### 3-3. 사고 유형은 다대다로 분리

처음에는 `전복·침몰`을 한 칸에 글자로 저장했습니다. 한 칸에 값이 둘이라 제1정규형에 맞지 않고, "침몰 사고만 보기"도 글자를 뒤져야 했습니다.

| 고치기 전 `incidents.type` | 고친 뒤 `incident_type_map` |
|---|---|
| `전복·침몰` | (사건, 1, 전복), (사건, 2, 침몰) |

```sql
CREATE TABLE incident_type_map (
  incident_id INTEGER NOT NULL REFERENCES incidents(id),
  ord         INTEGER NOT NULL,
  type_id     INTEGER NOT NULL REFERENCES incident_types(id),
  PRIMARY KEY (incident_id, ord),
  UNIQUE (type_id, incident_id)
) WITHOUT ROWID;
```

기본 키는 "이 사건의 유형"을, `UNIQUE`는 "이 유형의 사건"을 찾을 때 인덱스로 쓰입니다. 양쪽 방향을 모두 빠르게 찾습니다.

### 3-4. 문서 연결은 미리 계산

본문에서 다른 문서의 이름을 찾는 일은 글 전체를 훑어야 해서 느립니다. 화면을 열 때마다 하지 않고, `build_db.py`가 한 번 계산해 `links` 표에 저장합니다. 긴 이름부터 찾기 때문에 `흑범고래` 안의 `범고래`가 잘못 걸리지 않습니다.

### 3-5. 모르는 값은 NULL

사망자 수가 `0`이면 "없음", `NULL`이면 "출처에서 확인하지 못함"입니다. 두 경우를 구분해야 합계를 낼 때 잘못된 결론을 막을 수 있습니다.

## 4. 주요 SQL

결과는 모두 이 저장소의 `ocean.sqlite`에서 실행한 값입니다.

### 4-1. 하위 분류까지 모두 찾기 (재귀 CTE)

```sql
WITH RECURSIVE sub(id) AS (
  SELECT id FROM categories WHERE name = '무척추동물'   -- 시작점
  UNION ALL
  SELECT c.id FROM categories c JOIN sub ON c.parent_id = sub.id   -- 한 단계씩 아래로
)
SELECT c.name AS 분류, COUNT(*) AS 종수
FROM animals a JOIN categories c ON c.id = a.category_id
WHERE a.category_id IN sub
GROUP BY c.id
ORDER BY 종수 DESC, c.id;
```

| 분류 | 종수 |
|---|---:|
| 갑각류 | 9 |
| 연체동물 | 7 |
| 자포동물 | 5 |
| 극피동물 | 4 |
| 협각류 | 2 |

`갑각류`는 `무척추동물`의 두 단계 아래에 있지만 함께 나옵니다. `IN sub`는 `IN (SELECT id FROM sub)`를 줄여 쓴 SQLite 문법입니다.

### 4-2. 위로 올라가며 경로 만들기

문서 위의 `해양위키 > 해양 동물 > 척추동물 > 포유류`를 만듭니다. 4-1과 반대로 부모를 따라갑니다.

```sql
WITH RECURSIVE up(id, parent_id, name, depth) AS (
  SELECT id, parent_id, name, 0 FROM categories WHERE name = '포유류'
  UNION ALL
  SELECT c.id, c.parent_id, c.name, up.depth + 1
  FROM up JOIN categories c ON c.id = up.parent_id
)
SELECT id, name FROM up ORDER BY depth DESC;
```

| id | name |
|---:|---|
| 1 | 해양위키 |
| 3 | 해양 동물 |
| 31 | 척추동물 |
| 311 | 포유류 |

### 4-3. 상위 분류마다 합계 내기

분류마다 재귀를 따로 돌리지 않고, 모든 분류를 조상과 짝지은 뒤 한 번에 더합니다. `category_counts` 뷰의 원리입니다.

```sql
WITH RECURSIVE up(leaf, id) AS (
  SELECT id, id FROM categories
  UNION ALL
  SELECT up.leaf, c.parent_id
  FROM up JOIN categories c ON c.id = up.id
  WHERE c.parent_id IS NOT NULL
)
SELECT c.name AS 분류, COUNT(*) AS 종수
FROM up
JOIN animals a ON a.category_id = up.leaf
JOIN categories c ON c.id = up.id
WHERE c.name IN ('해양 동물', '척추동물', '무척추동물', '절지동물')
GROUP BY c.id
ORDER BY 종수 DESC;
```

| 분류 | 종수 |
|---|---:|
| 해양 동물 | 150 |
| 척추동물 | 123 |
| 무척추동물 | 27 |
| 절지동물 | 11 |

### 4-4. 코드에 이름 붙이기 (공통 코드 JOIN)

```sql
SELECT k.code AS 등급, k.name AS 이름, COUNT(a.id) AS 종수
FROM common_codes k
LEFT JOIN animals a ON a.status = k.code
WHERE k.group_code = 'IUCN_STATUS'
GROUP BY k.code
ORDER BY k.sort_order;
```

| 등급 | 이름 | 종수 |
|---|---|---:|
| CR | 위급 | 14 |
| EN | 위기 | 22 |
| VU | 취약 | 33 |
| NT | 준위협 | 12 |
| LC | 관심대상 | 55 |
| DD | 정보부족 | 3 |
| NE | 미평가 | 10 |
| MIX | 종별 상이 | 1 |

`LEFT JOIN`을 쓰면 해당하는 동물이 없는 등급도 0으로 나옵니다. 화면에서는 코드 이름을 처음에 한 번만 읽어 두고 다시 씁니다.

### 4-5. 유형으로 사건 찾기 (다대다)

```sql
SELECT t.name AS 유형, COUNT(*) AS 사건수
FROM incident_type_map m
JOIN incident_types t ON t.id = m.type_id
GROUP BY t.id
ORDER BY 사건수 DESC, t.name
LIMIT 5;
```

| 유형 | 사건수 |
|---|---:|
| 침몰 | 52 |
| 전복 | 34 |
| 좌초 | 15 |
| 충돌 | 12 |
| 화재 | 10 |

한 사건에 유형이 여러 개일 수 있어 합계는 124건보다 많습니다.

### 4-6. 이 문서를 언급한 문서 (역방향 링크)

```sql
SELECT l.from_entity AS 종류, COALESCE(a.name, i.title) AS 문서
FROM links l
LEFT JOIN animals a   ON l.from_entity = 'animal'   AND a.id = l.from_id
LEFT JOIN incidents i ON l.from_entity = 'incident' AND i.id = l.from_id
WHERE l.to_entity = 'animal'
  AND l.to_id = (SELECT id FROM animals WHERE name = '향고래')
ORDER BY 문서;
```

| 종류 | 문서 |
|---|---|
| animal | 꼬마향고래 |
| animal | 넓은주둥이상어 |
| animal | 대왕문어 |
| animal | 대왕오징어 |

문서의 종류에 따라 이름이 있는 표가 다릅니다. 두 표를 `LEFT JOIN`하고 `COALESCE`로 값이 있는 쪽을 고릅니다.

### 4-7. 기간으로 거르기

```sql
SELECT COUNT(*) AS 사건수, SUM(dead) AS 사망, SUM(dead IS NULL) AS 사망자_미확인
FROM incidents
WHERE date BETWEEN '2025-01-01' AND '2025-12-31';
```

| 사건수 | 사망 | 사망자_미확인 |
|---:|---:|---:|
| 22 | 94 | 0 |

`substr(date, 1, 4) = '2025'`로도 같은 결과가 나옵니다. 하지만 열을 함수로 감싸면 `date` 인덱스로 범위를 찾을 수 없습니다. 날짜를 `YYYY-MM-DD`로 저장했기 때문에 글자 순서가 곧 시간 순서입니다.

## 5. 인덱스

`PRIMARY KEY`와 `UNIQUE`는 SQLite가 알아서 처리하므로, 자주 찾고 정렬하는 열에만 따로 만들었습니다.

| 인덱스 | 쓰는 곳 |
|---|---|
| `animals(category_id)` | 분류별 동물 목록 |
| `animals(status, id, name)` | 등급 문서. 필요한 열이 인덱스에 모두 있어 표를 읽지 않는다 (커버링 인덱스) |
| `incidents(date DESC, id)` | 최신순 사건 목록 |
| `incidents(category_id, date DESC, id)` | 국내·해외별 최신순. 찾기와 정렬을 한 번에 처리한다 |
| `links(to_entity, to_id)` | 언급한 문서 찾기 |
| `sources(grade, publisher)` | 신뢰도별 출처 목록 |

실제로 쓰이는지 `EXPLAIN QUERY PLAN`으로 확인했습니다.

```
SELECT id, name FROM animals WHERE status = 'CR' ORDER BY id;
  → SEARCH animals USING COVERING INDEX idx_animals_status (status=?)

SELECT id, title FROM incidents ORDER BY date DESC, id LIMIT 5;
  → SCAN incidents USING INDEX idx_incidents_date

SELECT id, title FROM incidents WHERE category_id = 21 ORDER BY date DESC, id;
  → SEARCH incidents USING INDEX idx_incidents_category (category_id=?)

SELECT from_id FROM links WHERE to_entity = 'animal' AND to_id = 28;
  → SEARCH links USING COVERING INDEX idx_links_target (to_entity=? AND to_id=?)
```

`SEARCH`는 인덱스로 필요한 행만 찾았다는 뜻이고, `SCAN`은 처음부터 끝까지 읽었다는 뜻입니다. 정렬을 따로 하면 `USE TEMP B-TREE FOR ORDER BY`가 나오는데, 위 조회에는 없습니다. 두 번째 조회는 `SCAN`이지만 이미 최신순으로 정렬된 인덱스를 앞에서부터 다섯 줄만 읽고 멈춥니다.

두 가지를 더 했습니다.

- **`WITHOUT ROWID`:** `refs`처럼 여러 열을 묶은 기본 키가 대부분인 표에 씁니다. 표와 기본 키 인덱스에 같은 내용을 두 번 저장하지 않습니다.
- **`ANALYZE`:** 빌드 마지막에 실행해 표의 크기와 값의 분포를 기록합니다. SQLite가 이를 보고 알맞은 인덱스를 고릅니다.

## 6. 조회 횟수 줄이기

목록을 한 번 읽고 항목마다 다시 묻는 것을 N+1 문제라고 합니다. 각주가 그런 구조였습니다.

```js
// 고치기 전: 출처마다 한 번씩
ids.map(id => one('SELECT * FROM sources WHERE id = ?', [id]))
```

```sql
-- 고친 뒤: 출처 번호를 JSON 배열로 넘겨 한 번에. key는 배열의 순서라 각주 번호가 유지된다
SELECT s.id, s.title, s.publisher, s.url, s.published
FROM json_each(?) j JOIN sources s ON s.id = j.value
ORDER BY j.key;
```

필터도 고쳤습니다. 조건 하나로 "전체"와 "선택"을 모두 처리하면 인덱스를 쓰지 못합니다.

```sql
-- 고치기 전
WHERE (?1 = '' OR grp = ?1) AND (?2 = '' OR status = ?2)
-- 고친 뒤: 고른 조건만 넣는다
WHERE category_id = ? AND status = ?
```

같은 컴퓨터에서 1,000번 실행한 평균 시간입니다.

| 화면 | 전 | 후 |
|---|---|---|
| 동물 문서의 각주 | 0.70ms (12번 조회) | 0.11ms (2번) |
| 동물 목록 전체 | 3.93ms | 1.48ms |
| 조류만 보기 | 0.83ms | 0.21ms |
| 등급 문서 | 1.51ms (5번) | 0.48ms (1번) |
| 최근 사건 5건 | 0.27ms | 0.11ms |
| 국내 사건 | 1.14ms | 0.71ms |

데이터가 적어 사람이 느낄 정도의 차이는 아닙니다. 데이터가 늘었을 때를 대비한 구조입니다.

모든 값은 SQL에 이어 붙이지 않고 `?` 자리에 따로 넣습니다. 검색창에 SQL을 입력해도 명령이 아니라 글자로 다뤄집니다. 한 번 해석한 문장은 `src/lib/db.js`가 보관했다가 다시 씁니다.

## 7. 한계

- **읽기 전용입니다.** 방문자가 바꾼 내용을 저장할 서버가 없습니다.
- **데이터베이스 파일이 공개됩니다.** 누구나 내려받을 수 있으므로 비밀 정보를 넣으면 안 됩니다.
- **검색은 전체를 훑습니다.** `LIKE '%고래%'`처럼 가운데 글자를 찾는 조회는 일반 인덱스로 빨라지지 않습니다.
- **`refs`, `sections`, `links`의 문서 번호에는 외래 키가 없습니다.** 여러 종류의 문서를 한 표에서 가리키기 때문입니다.

---

## 자료에 대해

- 출처마다 신뢰도를 매겼습니다. A는 공식기관과 학술 자료, B는 언론과 전문매체, C는 위키와 정리 사이트입니다.
- 번호가 없는 생태 설명과 사건의 배경에는 일반 지식으로 쓴 내용이 있습니다. 잘못된 내용이 있을 수 있으니 인용하기 전에 확인하세요.
- 영국과 한국의 사고를 많이 실어 실제 발생 분포와 다릅니다.
- 서식지 지도는 직접 그린 대략적인 범위입니다. 육지 윤곽은 Natural Earth 자료입니다.
- 동물 사진은 위키미디어 공용에서 가져오며, 작가와 사용 조건을 사진 아래에 표시합니다.
