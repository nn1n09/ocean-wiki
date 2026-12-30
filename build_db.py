"""data/schema.sql + categories.sql + seed.sql + habitats.sql -> public/data/
사용법: python build_db.py   (추가 설치 없음)"""
import base64
import re
import sqlite3
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"          # 원본
OUT = ROOT / "public" / "data"  # 사이트가 읽는 파일
db_path = OUT / "ocean.sqlite"
db_path.unlink(missing_ok=True)

con = sqlite3.connect(db_path)
con.execute("PRAGMA foreign_keys = ON")
for name in ("schema.sql", "codes.sql", "categories.sql", "seed.sql", "seed-2.sql", "incident-types.sql",
             "incident-points.sql", "aliases.sql", "habitats.sql"):
    con.executescript((DATA / name).read_text(encoding="utf-8"))

# 본문: "# 종류 번호 메모" 아래에 "## 문단 제목"과 내용을 쓴다
for path in sorted(DATA.glob("articles-*.md")):
    entity, number, order, title, lines = None, 0, 0, None, []

    def save():
        if title:
            con.execute("INSERT INTO sections VALUES (?,?,?,?,?)", (entity, number, order, title, "\n".join(lines).strip()))

    for line in path.read_text(encoding="utf-8").splitlines() + ["# end 0"]:
        if line.startswith("## "):
            save()
            order, title, lines = order + 1, line[3:].strip(), []
        elif line.startswith("# "):
            save()
            entity, number = line[2:].split()[:2]
            number, order, title, lines = int(number), 0, None, []
        else:
            lines.append(line)

# 문서 연결: 본문에 다른 문서의 이름이 나오면 links에 적는다. 긴 이름부터 찾아 범고래가 흑범고래 안에서 걸리지 않게 한다
con.execute("INSERT OR IGNORE INTO aliases SELECT name, 'animal', id FROM animals WHERE id <> 25")
target = {term: (entity, number) for term, entity, number in con.execute("SELECT * FROM aliases")}
pattern = re.compile("(?:" + "|".join(map(re.escape, sorted(target, key=len, reverse=True))) + ")(?![속류])")   # 참고래속, 귀상어류는 무리를 가리킨다
SKIP = {("animal", 60, "참고래"), ("animal", 51, "참고래")}   # 다른 동물을 가리키는 말
texts = con.execute("""
    SELECT entity, entity_id, body FROM sections
    UNION ALL SELECT 'animal', id, summary FROM animals
    UNION ALL SELECT 'incident', id, summary || ' ' || detail FROM incidents""").fetchall()
found = {(entity, number, term, *target[term]) for entity, number, text in texts for term in pattern.findall(text)
         if target[term] != (entity, number) and (entity, number, term) not in SKIP}
con.executemany("INSERT INTO links VALUES (?,?,?,?,?)", sorted(found))

con.commit()
con.execute("ANALYZE")   # 표의 크기와 값의 분포를 기록해 SQLite가 알맞은 인덱스를 고르게 한다
con.commit()
con.execute("VACUUM")
for table in ("common_codes", "categories", "incidents", "incident_types", "animals", "links", "litter_items", "sections", "sources", "refs"):
    print(table, con.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0])
con.close()

# index.html을 더블클릭해서 열 때(file://) 쓰는 예비 사본
encoded = base64.b64encode(db_path.read_bytes()).decode()
(OUT / "ocean.db.js").write_text(f'window.OCEAN_DB="{encoded}";\n', encoding="utf-8")
print("완료:", db_path)
