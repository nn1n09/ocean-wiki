-- 해양위키 DB 구조 (SQLite)
CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);

-- 공통 코드. group_code가 코드의 종류, code가 저장하는 값이다
CREATE TABLE common_codes (
  group_code TEXT NOT NULL, code TEXT NOT NULL, name TEXT NOT NULL, note TEXT, sort_order INTEGER NOT NULL,
  PRIMARY KEY (group_code, code), UNIQUE (group_code, sort_order)
) WITHOUT ROWID;

-- 출처. grade_group은 늘 'SOURCE_GRADE'인 생성 열이다. 덕분에 다른 종류의 코드(CR 등)가 들어오면 외래 키 오류가 난다
CREATE TABLE sources (
  id TEXT PRIMARY KEY, title TEXT NOT NULL, publisher TEXT NOT NULL,
  url TEXT NOT NULL, published TEXT NOT NULL, grade TEXT NOT NULL,
  grade_group TEXT GENERATED ALWAYS AS ('SOURCE_GRADE') VIRTUAL,
  FOREIGN KEY (grade_group, grade) REFERENCES common_codes(group_code, code)
);

-- 분류 계층. 한 표 안에서 parent_id로 상위 분류를 가리킨다 (맨 위는 NULL)
CREATE TABLE categories (
  id INTEGER PRIMARY KEY, parent_id INTEGER REFERENCES categories(id), name TEXT NOT NULL,
  CHECK (parent_id <> id), UNIQUE (parent_id, name)
);

CREATE TABLE incidents (
  id INTEGER PRIMARY KEY, date TEXT NOT NULL, title TEXT NOT NULL,
  category_id INTEGER NOT NULL REFERENCES categories(id), place TEXT NOT NULL,
  dead INTEGER, missing INTEGER, rescued INTEGER,      -- NULL = 출처에서 확인되지 않음
  summary TEXT NOT NULL, detail TEXT NOT NULL, asof TEXT NOT NULL, caution TEXT
);

-- 사고 유형. '전복·침몰'처럼 여러 개일 수 있어 사건과 다대다로 잇는다
CREATE TABLE incident_types (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);
CREATE TABLE incident_type_map (
  incident_id INTEGER NOT NULL REFERENCES incidents(id), ord INTEGER NOT NULL,
  type_id INTEGER NOT NULL REFERENCES incident_types(id),
  PRIMARY KEY (incident_id, ord), UNIQUE (type_id, incident_id)
) WITHOUT ROWID;

-- 사건 지도에 찍을 위치 (대략)
CREATE TABLE incident_points (
  incident_id INTEGER PRIMARY KEY REFERENCES incidents(id),
  lat REAL NOT NULL CHECK (lat BETWEEN -90 AND 90), lon REAL NOT NULL CHECK (lon BETWEEN -180 AND 180)
);

CREATE TABLE animals (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, sci TEXT NOT NULL,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  status TEXT NOT NULL,
  population TEXT NOT NULL, habitat TEXT NOT NULL, diet TEXT NOT NULL,
  summary TEXT NOT NULL, caution TEXT,
  status_group TEXT GENERATED ALWAYS AS ('IUCN_STATUS') VIRTUAL,
  FOREIGN KEY (status_group, status) REFERENCES common_codes(group_code, code)
);

-- 최근 10년 개체 수 변화. 전 세계 총수가 아니라 title에 적힌 집단의 수치다
CREATE TABLE trends (
  animal_id INTEGER PRIMARY KEY REFERENCES animals(id), title TEXT NOT NULL, unit TEXT NOT NULL,
  change TEXT NOT NULL, note TEXT NOT NULL
);
CREATE TABLE trend_points (
  animal_id INTEGER NOT NULL REFERENCES trends(animal_id), year INTEGER NOT NULL,
  value REAL,                    -- 대푯값. 범위만 발표됐으면 NULL
  lo REAL, hi REAL,              -- 추정 범위
  other INTEGER NOT NULL DEFAULT 0,   -- 1이면 조사 방법이 달라 선으로 잇지 않음
  PRIMARY KEY (animal_id, year, other)
) WITHOUT ROWID;

-- 서식지 지도. 경로는 x=경도+30, y=90-위도 좌표의 SVG path
CREATE TABLE habitats (
  animal_id INTEGER PRIMARY KEY REFERENCES animals(id), area TEXT NOT NULL, points TEXT NOT NULL,
  zoom TEXT, zoom_land TEXT, zoom_area TEXT     -- 좁은 지역에 사는 종의 확대 지도
);

CREATE TABLE litter_sets (
  id INTEGER PRIMARY KEY, category_id INTEGER NOT NULL REFERENCES categories(id), title TEXT NOT NULL, period TEXT NOT NULL,
  basis TEXT NOT NULL, unit TEXT NOT NULL, note TEXT NOT NULL
);
CREATE TABLE litter_items (
  set_id INTEGER NOT NULL REFERENCES litter_sets(id), ord INTEGER NOT NULL,
  name TEXT NOT NULL, value REAL NOT NULL, pct REAL NOT NULL, PRIMARY KEY (set_id, ord)
) WITHOUT ROWID;
CREATE TABLE litter_yearly (year INTEGER PRIMARY KEY, total INTEGER NOT NULL, coastal INTEGER NOT NULL);

-- 쓰레기가 바다에서 부서지는 데 걸리는 시간(추정)
CREATE TABLE litter_decay (ord INTEGER PRIMARY KEY, name TEXT NOT NULL, years REAL NOT NULL, label TEXT NOT NULL);

-- 국내 어선사고 (연도별)
CREATE TABLE vessel_yearly (year INTEGER PRIMARY KEY, accidents INTEGER NOT NULL, dead_missing INTEGER NOT NULL, injured INTEGER NOT NULL);

-- 문서 본문의 문단. data/articles-*.md에서 만들어진다
CREATE TABLE sections (
  entity TEXT NOT NULL, entity_id INTEGER NOT NULL, ord INTEGER NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL,
  PRIMARY KEY (entity, entity_id, ord)
);

-- 어떤 문서의 어떤 항목(field)이 어떤 출처에 근거하는지
CREATE TABLE refs (
  entity TEXT NOT NULL, entity_id INTEGER NOT NULL, field TEXT NOT NULL,
  source_id TEXT NOT NULL REFERENCES sources(id),
  PRIMARY KEY (entity, entity_id, field, source_id)
) WITHOUT ROWID;

-- 본문에 나오면 문서로 이어 줄 이름
CREATE TABLE aliases (
  term TEXT PRIMARY KEY, entity TEXT NOT NULL CHECK (entity IN ('animal','incident')), entity_id INTEGER NOT NULL
) WITHOUT ROWID;

-- 문서 사이의 연결. build_db.py가 본문을 읽어 미리 계산한다
CREATE TABLE links (
  from_entity TEXT NOT NULL, from_id INTEGER NOT NULL, term TEXT NOT NULL REFERENCES aliases(term),
  to_entity TEXT NOT NULL, to_id INTEGER NOT NULL,
  PRIMARY KEY (from_entity, from_id, term)
) WITHOUT ROWID;

-- 분류마다 맨 위부터의 경로와 깊이. 예: 해양위키 > 해양 동물 > 척추동물 > 포유류
CREATE VIEW category_paths AS
WITH RECURSIVE tree(id, name, path, depth) AS (
  SELECT id, name, name, 0 FROM categories WHERE parent_id IS NULL
  UNION ALL
  SELECT c.id, c.name, t.path || ' > ' || c.name, t.depth + 1 FROM categories c JOIN tree t ON c.parent_id = t.id
)
SELECT * FROM tree;

-- 목록 화면이 읽는 뷰. 긴 본문 열은 빼고 필요한 열만 고른다
CREATE VIEW animal_list AS
SELECT a.id, a.name, a.sci, a.category_id, c.name AS grp, a.status, a.population, a.habitat, a.diet
FROM animals a JOIN categories c ON c.id = a.category_id;

CREATE VIEW incident_list AS
SELECT i.id, i.date, i.title, i.category_id, c.name AS region, i.place, i.dead, i.missing, i.rescued,
  (SELECT GROUP_CONCAT(name, '·') FROM (SELECT t.name FROM incident_type_map m JOIN incident_types t ON t.id = m.type_id
    WHERE m.incident_id = i.id ORDER BY m.ord)) AS type
FROM incidents i JOIN categories c ON c.id = i.category_id;

-- 인덱스: 자주 찾고 정렬하는 열에만 만든다. PRIMARY KEY와 UNIQUE는 SQLite가 알아서 처리한다
CREATE INDEX idx_animals_category ON animals(category_id);              -- 분류별 목록 (번호순 정렬 포함)
CREATE INDEX idx_animals_status ON animals(status, id, name);           -- 등급별 목록. 표를 읽지 않고 인덱스만으로 답한다
CREATE INDEX idx_incidents_date ON incidents(date DESC, id);            -- 최신순 목록
CREATE INDEX idx_incidents_category ON incidents(category_id, date DESC, id);   -- 국내/해외별 최신순
CREATE INDEX idx_links_target ON links(to_entity, to_id);               -- 이 문서를 언급한 문서
CREATE INDEX idx_sources_grade ON sources(grade, publisher);            -- 신뢰도별 출처 목록

-- 분류마다 하위 분류까지 모두 더한 문서 수
CREATE VIEW category_counts AS
WITH RECURSIVE up(leaf, id) AS (      -- 분류에서 위로 올라가며 모든 상위 분류와 짝짓는다
  SELECT id, id FROM categories
  UNION ALL
  SELECT up.leaf, c.parent_id FROM up JOIN categories c ON c.id = up.id WHERE c.parent_id IS NOT NULL
), docs(category_id, n) AS (
  SELECT category_id, COUNT(*) FROM animals GROUP BY category_id
  UNION ALL SELECT category_id, COUNT(*) FROM incidents GROUP BY category_id
  UNION ALL SELECT category_id, COUNT(*) FROM litter_sets GROUP BY category_id
)
SELECT up.id, SUM(docs.n) AS n FROM up JOIN docs ON docs.category_id = up.leaf GROUP BY up.id;
