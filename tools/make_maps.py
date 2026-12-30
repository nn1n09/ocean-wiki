"""서식지 지도 데이터(data/habitats.sql)를 만든다. 지도 범위를 바꿀 때만 필요하다.
준비: pip install shapely, Natural Earth 육지 자료(npm world-atlas의 land-110m/50m을 GeoJSON으로 변환)
사용법: python tools/make_maps.py <land-110m.json> <land-50m.json>
범위는 문서의 서식지 설명을 바탕으로 손으로 그린 대략적인 구역이며 IUCN 공식 경계가 아니다."""
import json, sys
from pathlib import Path
from shapely import affinity
from shapely.geometry import Polygon, Point, box, shape
from shapely.ops import unary_union as U

def load(p):
    d = json.load(open(p))
    out = []
    for f in d.get("features", [d]):
        g = shape(f["geometry"])
        for q in getattr(g, "geoms", [g]):
            rings = []
            for ring in [q.exterior, *q.interiors]:  # 날짜변경선을 넘는 윤곽은 이어서 편 다음 다시 자른다
                pts, off, last = [], 0, None
                for x, y in ring.coords:
                    if last is not None: off += -360 if x - last > 180 else 360 if x - last < -180 else 0
                    last = x; pts.append((x + off, y))
                if abs(pts[-1][0] - pts[0][0]) > 180: pts += [(pts[-1][0], -90), (pts[0][0], -90)]  # 남극
                rings.append(pts)
            u = Polygon(rings[0], rings[1:]).buffer(0)
            out += [affinity.translate(u, k).intersection(box(-180, -90, 180, 90)) for k in (-360, 0, 360)]
    return U(out).buffer(.001)
LAND, LAND50 = load(sys.argv[1]), load(sys.argv[2])
P = Polygon

def shift(g):  # 태평양이 가운데 오도록 서경 30도에서 자른다: x = 경도+30 (0~360), y = 90-위도
    g = U([affinity.translate(g.intersection(box(-30, -90, 180, 90)), 30), affinity.translate(g.intersection(box(-180, -90, -30, 90)), 390)])
    return affinity.affine_transform(g, [1, 0, 0, -1, 0, 90])
def path(g, tol, nd=1):
    out = []
    for q in getattr(g.simplify(tol), "geoms", [g.simplify(tol)]):
        if q.geom_type != "Polygon" or q.area < tol * tol: continue
        for r in [q.exterior, *q.interiors]:
            out.append("M" + "L".join(f"{round(x, nd):g} {round(y, nd):g}" for x, y in list(r.coords)[:-1]) + "Z")
    return "".join(out)

soft = lambda g, d=2.5: g.buffer(d).buffer(-2 * d).buffer(d) if g and not g.is_empty else g   # 모서리를 둥글게
band = lambda s, n: box(-180, s, 180, n)
MED = P([(-5.5,35),(-5.5,36.5),(0,41),(3,43.8),(10,45.8),(20,46),(28,47.5),(42,47.5),(42,41),(36.8,36.5),(35.3,31),(20,30),(10,33.3),(-2,34.8)])
CASP, RED, GULF = box(46,36,56,48), P([(32,30),(36,30),(43.4,13.5),(42.5,12.5),(37,18)]), box(47,23.8,56.3,31)
BALTIC, HUDSON, OKH = box(9.5,53.5,31,66), box(-95,50,-65,70), box(135,46,156,62)
IN = [MED, CASP]
def sea(g, *cut): return g.difference(U([*IN, *cut]))
def coast(d, g, *cut): return LAND50.intersection(g.buffer(d)).buffer(d).intersection(g).difference(U([*IN, *cut]) if cut else U(IN))
NORW = P([(-25,60),(20,60),(20,72),(5,78),(-12,72),(-25,66)])

korea = (115, 31.5, 133, 42)
A = {  # 번호: (구역, 지점[(이름, 경도, 위도)], 확대 범위 또는 None)
 1: (sea(band(-76,70), RED, GULF, BALTIC, HUDSON), [], None),
 2: (sea(band(-60,62), RED, GULF, BALTIC, HUDSON, soft(box(40,2,100,30))), [], None),
 3: (soft(P([(-81.7,28),(-81.5,31),(-78,34.5),(-76,36),(-75,39.5),(-71,42),(-67,45.5),(-66,50),(-60,50),(-57,47),(-60,43),(-66,40),(-71,37),(-74,33),(-78,29),(-80,27)]), .5), [("케이프코드만",-70.3,41.9)], (-88,24,-50,53)),
 4: (soft(P([(-115,31.8),(-113.5,31.4),(-113.7,30.4),(-114.8,30.3)]), .15), [("바키타 서식지",-114.4,31)], (-119,21.5,-104,34)),
 5: (coast(2.2, box(18,-36,155,30)).union(coast(.7, P([(129.2,30),(129.6,33.9),(131,35.2),(133,36),(141,36),(141,30)]))).union(Point(126.55,33.38).buffer(.75)), [("제주",126.55,33.38)], korea),
 6: (soft(U([box(162,54,180,66), box(-180,56,-160,68), box(136,44,162,62), P([(128,38.2),(141.5,38.2),(141.5,52),(138,52),(130,42.5)]), box(116,34.5,127,41)]), 1.2), [("백령도",124.7,37.95)], korea),
 7: (soft(U([sea(band(68,88), NORW), sea(HUDSON.union(box(-65,52,-52,70))), box(17,57,30,66), box(136,50,158,62), box(162,60,180,68), box(-180,59,-158,68)])), [], None),
 8: (band(-68,-50), [("사우스조지아섬",-36.8,-54.3)], None),
 9: (band(-74,-43), [("사우스조지아섬",-36.8,-54.3),("케르겔렌 제도",69.5,-49.3),("매쿼리섬",158.9,-54.6)], None),
 10: (coast(1.5, U([box(145,43,157,51), box(156,50,167,57), box(167,51,180,56), box(-180,50.5,-150,58), box(-155,56,-130,61), box(-136,46.5,-123,58), box(-123.2,34,-120,37.8)])), [], None),
 11: (soft(U([sea(band(68,86), NORW), box(-95,51,-77,68), box(-72,58,-55,70)])), [("서부 허드슨만",-93,58.5)], None),
 12: (LAND50.intersection(band(-90,-62)).buffer(3.5).intersection(band(-80,-62)), [], None),
 13: (sea(band(-35,35)).union(box(20,31,36,37)), [], None),
 14: (coast(5, band(-30,30)), [], None),
 15: (sea(band(-45,60), RED, GULF, BALTIC, HUDSON), [], None),
 16: (sea(band(-32,33)), [], None),
 17: (sea(band(-33,34), GULF), [], None),
 18: (sea(band(-30,30), GULF, RED), [], None),
 19: (coast(2.5, U([box(68,-12,142,32), box(124,32,141,35.8)])), [], None),
 20: (soft(band(-78,-57).union(box(-70,-60,30,-51))), [], None),
 21: (None, [("알다브라",46.3,-9.4),("크리스마스섬",105.6,-10.5),("안다만 제도",92.8,12),("괌",144.8,13.4),("바누아투",167.5,-16),("투아모투 제도",-145,-17)], None),
 22: (coast(4, U([box(32,-27,180,27), box(-180,-27,-135,27), box(-98,8,-34,28)]), RED, GULF), [], None),
 23: (coast(3.5, U([box(32,-27,180,30), box(-180,-23,-173,-12)])), [], None),
 24: (coast(4, box(32,-28,81,16)), [], None),
 25: (coast(5, band(-30,31), box(-20,-30,15,22)), [], None),
 26: (sea(band(-75,75), RED, GULF, BALTIC, HUDSON), [], None),
 27: (sea(band(-78,78), BALTIC), [], None),
 28: (sea(band(-65,65), RED, GULF, BALTIC, HUDSON).union(box(0,33,36,43)), [], None),
 29: (soft(U([sea(band(66,82), NORW), HUDSON, box(-72,46,-60,50), box(136,52,160,62), box(162,58,180,68), box(-180,56,-150,70)])), [], None),
 30: (soft(U([box(-95,66,-50,80), box(-60,60,-52,70), box(-25,68,60,83)])), [], None),
 31: (coast(1.2, U([box(117,22,127.5,41), box(126,33.8,131,35.6), box(129,32,141,38)])), [], None),
 32: (coast(1.8, box(32,-27,170,27), GULF), [], None),
 33: (soft(U([box(-180,58,-157,73), box(160,62,180,74), box(105,72,150,78), box(20,70,72,82), box(-95,62,-55,80), box(-22,70,-10,80)])), [], None),
 34: (coast(4, U([band(20,48), band(-48,-18)])), [], None),
 35: (coast(4, band(-35,40)), [("갈라파고스",-90.5,-0.5)], None),
 36: (soft(U([box(-75,48,20,80), box(20,68,50,80), box(-70,40,-45,50)])), [], None),
 37: (sea(band(-50,60), RED, GULF, BALTIC, HUDSON).union(box(0,33,36,43)), [], None),
 38: (soft(sea(box(-98,5,15,68), BALTIC)).union(MED.intersection(box(-6,30,36,46))), [], None),
 39: (coast(2.5, box(92,-20,150,24)), [], None),
 40: (coast(1.8, U([box(128,35,142,46), box(141,40,180,62), box(-180,50,-150,60), box(-160,53,-130,61), box(-136,33,-117,58)])), [], None),
 41: (coast(2, box(92,-24,180,20)), [], None),
 42: (coast(1.5, box(113,-41,151,-26)), [], None),
 43: (coast(1.2, P([(131.5,30.8),(131.5,33),(135,34.6),(139,36),(140.3,37),(141,40),(143,40),(142,35),(138.5,33),(133,31)])), [("스루가만",138.6,34.8)], (127,29,147,43)),
 44: (coast(2.2, box(-77,35,-50,53)), [], (-82,32,-48,54)),
 45: (soft(U([box(128.8,35.3,141,46), box(140,46,160,60), box(162,54,180,66), box(-180,54,-160,70), box(-66,43,-48,58), box(-58,60,-50,72)])), [("영덕",129.5,36.4)], None),
 46: (coast(3, box(32,-27,172,30), GULF), [], None),
 47: (coast(1.5, U([box(94,-10,125,32), box(129,32,136,35)])), [], None),
 48: (U([box(118,28,130,41), P([(127,32),(130,33.5),(136,36),(141,42),(138,43),(130,41),(127,36)])]), [], (115,27,143,44)),
 49: (coast(3, band(-45,62)).union(MED), [], None),
 50: (coast(1.8, U([box(-180,50,-150,58), box(-160,54,-130,61), box(-136,29,-113,58)])), [], None),
 51: (soft(U([sea(band(66,80),NORW),HUDSON,box(136,53,150,60),box(-65,60,-50,75)])), [], None),
 52: (soft(U([box(140,42,165,60),box(165,48,180,62),box(-180,50,-145,62)]),1.5), [], None),
 53: (sea(band(-62,-22)), [], None),
 54: (sea(band(-75,75),RED,GULF,BALTIC,HUDSON).union(box(0,36,9,43.5)), [], None),
 55: (sea(band(10,75),RED,GULF,BALTIC,HUDSON,box(40,0,100,30)), [], None),
 56: (sea(band(-77,-10)), [], None),
 57: (sea(band(-38,38),RED,GULF), [], None),
 58: (soft(P([(-97,26.5),(-95.5,28),(-90,28.6),(-86.5,29.8),(-84.5,28),(-85,26.8),(-90,27.2),(-95,26)]),.3), [], (-98, 18, -79, 31)),
 59: (soft(U([coast(2.5,U([box(-125,22,-108,49),box(-140,48,-122,60),box(-165,53,-140,61)])),box(-180,57,-155,73),box(140,44,157,58)]),.8), [], None),
 60: (sea(band(-55,-30)), [], None),
 61: (sea(band(-60,60),RED,GULF,BALTIC,HUDSON,box(105,-8,125,25)).union(box(0,34,34,43)), [], None),
 62: (soft(U([box(130,34,142,50),box(141,34,180,58),box(-180,35,-125,58)]),1.5), [], None),
 63: (soft(box(-65,42,12,76),1).difference(U([MED,BALTIC])), [], None),
 64: (sea(band(-38,42),RED,GULF,BALTIC,MED), [], None),
 65: (soft(U([box(-70,36,12,72),band(-65,-30)]),1).difference(U([BALTIC,MED])).union(box(-5,35.5,9,43)), [], None),
 66: (sea(band(-45,45),RED,GULF,BALTIC,MED), [], None),
 67: (sea(band(-50,58),RED,GULF,BALTIC,HUDSON).union(box(0,33,34,43)), [], None),
 68: (sea(band(-48,60),BALTIC,HUDSON).union(MED), [], None),
 69: (sea(band(-45,55),RED,GULF,BALTIC,HUDSON,box(40,-20,100,25)).union(MED), [], None),
 70: (sea(band(-40,48),RED,GULF,BALTIC,HUDSON).union(box(0,33,34,43)), [], None),
 71: (sea(band(-30,30),GULF), [], None),
 72: (soft(sea(U([box(-98,8,-10,38),box(-60,-28,14,8)]),MED),1), [], None),
 73: (soft(U([box(128,32,142,48),box(141,32,180,52),box(-180,35,-117,58),box(-122,24,-110,36)]),1.5), [], None),
 74: (coast(.8,box(166,-48,179,-36)), [], (166,-48,179,-34)),
 75: (coast(1.4,U([box(79,8,100,23),box(98,-9,125,14)])), [], None),
 76: (soft(U([coast(4,U([box(-12,43,32,72),box(-75,40,-45,66),box(-25,60,-12,68)])),coast(4,U([box(135,38,180,66),box(-180,52,-120,66),box(-130,35,-120,53)])),box(27,41,42,47)]),.6), [], None),
 77: (soft(U([box(130,36,142,50),box(141,35,180,62),box(-180,40,-125,60),box(-130,33,-119,50)]),1.5), [], None),
 78: (sea(band(-42,45),RED,GULF,BALTIC,MED), [], None),
 79: (coast(3,U([box(138,42,180,62),box(-180,50,-130,61),box(-138,36,-121,58)])), [], None),
 80: (coast(2,U([box(-128,20,-106,50),box(-135,46,-122,58)])), [], None),
 81: (coast(1.5,box(-93,-2.5,-88,2)), [("갈라파고스",-90.5,-0.6)], (-93, -3, -88, 2.5)),
 82: (coast(2.5,U([box(-82,-56,-70,-4),box(-76,-56,-50,-28)])), [], None),
 83: (soft(U([box(130,36,142,48),box(141,36,180,60),box(-180,42,-125,59),box(-130,33,-119,48)]),1.5), [], None),
 84: (coast(2.2,U([box(10,-36,29,-14),box(139,-45,152,-36)])), [], None),
 85: (soft(U([coast(2.5,U([box(-72,41,-52,52),box(-25,48,12,72)])),BALTIC]),.5), [], None),
 86: (coast(2,U([box(-25,48,32,80),box(-80,38,-45,72),box(141,42,180,60),box(-180,50,-130,61),box(-138,28,-114,58)])), [], None),
 87: (soft(U([box(-68,46,-48,80),box(-25,66,20,80),box(20,68,60,82),box(33,63,42,68)]),1.5), [], None),
 88: (soft(U([box(-65,46,-42,72),box(-40,62,10,78)]),1.5), [], None),
 89: (soft(U([coast(4,box(-180,66,180,82)),HUDSON,box(136,50,160,62),box(162,58,180,68),box(-180,56,-155,72)]).difference(NORW),1), [], None),
 90: (soft(band(-78,-54),1), [], None),
 91: (LAND50.intersection(band(-90,-62)).buffer(3).intersection(band(-80,-61)), [], None),
 92: (soft(band(-77,-60),1), [], None),
 93: (coast(1.2,box(-179,18,-154,29)).union(P([(-178.8,28.9),(-178,27.6),(-161,20.9),(-160,22.8)])), [("하와이제도",-157,21)], (-180, 16, -152, 31)),
 94: (soft(U([coast(.9,box(19,34,37,41.5)).union(LAND50.intersection(box(19,34,36.5,41.5)).buffer(.9).intersection(box(19,34,36.3,41)).difference(LAND50)),box(-17.6,32.2,-16.2,33.4),box(-18.2,20,-16.6,22)]),.15), [], (15, 31, 38, 44)),
 95: (soft(U([box(-122,27,-113,38),box(-160,40,-124,56),box(-180,44,-160,52),box(-128,34,-121,48)]),2), [], None),
 96: (coast(1.4,U([box(-98,8,-60,30.5),box(-84,25,-79.5,31.5),box(-62,-13,-34,12)])), [], None),
 97: (sea(band(-60,-44)), [("사우스조지아섬",-36.8,-54.3)], None),
 98: (LAND50.intersection(band(-90,-60)).buffer(4).intersection(band(-79,-58)), [], None),
 99: (soft(U([box(-70,-68,-52,-60),box(-62,-63,-24,-53)]),1.5), [], None),
 100: (soft(U([box(-70,-67,-22,-50),box(36,-55,78,-44),box(155,-57,162,-52)]),1.5), [], None),
 101: (coast(1.6,U([box(114,-45,153,-30),box(165,-48,179,-34)])), [], None),
 102: (coast(1.3,U([box(12,-36,20,-22),box(17,-36,28,-32)])), [("볼더스비치",18.45,-34.2)], (8, -38, 32, -20)),
 103: (coast(1.3,box(-82,-42,-69,-5)), [], None),
 104: (coast(1,box(-92.2,-1.6,-89,1)), [("갈라파고스",-91.2,-0.4)], (-93, -3, -88, 2.5)),
 105: (soft(U([coast(.8,box(166,-48,172.5,-44)),box(165,-51.5,167.5,-49.8),box(168,-53.3,170.5,-51.8)]),.2), [], (160, -54, 180, -38)),
 106: (soft(U([box(-75,-64,-22,-50),box(0,-56,82,-44)]),2), [], None),
 107: (sea(band(-64,-28)), [("사우스조지아섬",-36.8,-54.3)], None),
 108: (soft(U([box(-68,43,-45,62),box(-30,48,12,72),box(5,66,50,79)]),2).difference(BALTIC), [], None),
 109: (sea(band(-38,45),GULF,box(-100,40,-125,45)).union(MED), [], None),
 110: (sea(band(-22,25),RED,GULF,MED,box(-98,8,-60,31)), [], None),
 111: (soft(U([box(-97.8,18.5,-81,30),P([(-81,25),(-81.5,31),(-76,35),(-74,40),(-70,42),(-66,41),(-73,34),(-79,27)])]),.6), [], (-99, 16, -62, 45)),
 112: (coast(3,box(112,-25,154,-7)), [], None),
 113: (coast(.6,box(-92.2,-1.8,-89,1)), [("갈라파고스",-90.6,-0.6)], (-93, -3, -88, 2.5)),
 114: (sea(U([box(28,-36,180,32),box(-180,-30,-77,28)]),RED,GULF,box(-98,8.5,-60,31)), [], None),
 115: (sea(U([band(25,70),band(-55,-25)]),RED,GULF,BALTIC,HUDSON,box(100,60,180,71),box(-180,60,-100,71)).union(box(0,36,9,43.5)), [], None),
 116: (sea(band(-35,38),MED), [], None),
 117: (sea(band(-48,50),RED,GULF,BALTIC,HUDSON).union(MED), [], None),
 118: (sea(band(-50,60),RED,GULF,BALTIC,HUDSON).union(MED), [], None),
 119: (coast(4,U([band(18,46),band(-42,-15)])).union(box(0,36,9,43.5)), [], None),
 120: (coast(4,band(-30,34),MED), [], None),
 121: (sea(band(-45,55),RED,GULF,BALTIC,HUDSON,box(-180,45,-130,56)).union(MED), [], None),
 122: (coast(2.2,band(-32,32),MED,RED), [], None),
 123: (coast(2,U([box(32,-27,180,28),box(-180,-28,-134,28)])), [], None),
 124: (coast(2,U([box(32,-28,180,28),box(-180,-28,-130,28),box(-95,-3,-77,12)])), [], None),
 125: (sea(band(-35,38),RED,GULF,MED), [], None),
 126: (soft(coast(4,U([box(125,20,145,40),box(140,-45,180,-28),box(10,-38,35,-25),box(-20,30,0,48),box(-97,22,-75,32),box(-125,28,-115,36),box(-52,-32,-38,-18)])),1), [("스루가만",138.6,34.8)], None),
 127: (coast(2.2,box(32,-32,170,32)), [], None),
 128: (coast(2,U([box(32,-30,180,26),box(-180,-28,-140,26)])), [("몰디브",73.5,4)], None),
 129: (coast(1,U([box(38,-28,46,-4),box(42.5,-13.5,46,-10.5),box(30,-30,34,-26)])), [("코모로제도",43.4,-11.9)], None),
 130: (coast(1.8,U([box(32,-27,180,28),box(-180,-24,-140,12)])), [], None),
 131: (soft(U([box(122,18,142,44),box(135,15,180,50),box(-180,20,-112,50)]),2), [], None),
 132: (soft(U([band(-50,-32),box(100,-32,125,-10)]),2), [], None),
 133: (soft(U([coast(1.8,U([box(-25,30,32,71)])),BALTIC,MED.intersection(box(-6,31,36,46)),P([(-70,22),(-48,22),(-10,45),(-10,52),(-30,45)])]),.8), [("사르가소해",-60,26)], None),
 134: (soft(U([coast(1.6,box(108,20,142,42)),P([(122,20),(128,16),(140,13),(145,14),(143,17),(130,21),(125,25)])]),.8), [("마리아나해령",142.5,15)], None),
 135: (soft(U([box(-75,38,-44,66),box(-45,59,12,72),box(-12,48,12,62),box(10,68,55,79),BALTIC]),1.5), [], None),
 136: (sea(band(-38,40),RED,GULF,MED), [], None),
 137: (sea(band(-48,58),RED,GULF,BALTIC,HUDSON,box(-180,50,-130,59),box(155,48,180,59)).union(MED), [], None),
 138: (coast(1.8,U([box(32,-30,180,30),box(-180,-22,-168,-8)])), [], None),
 139: (coast(1.8,U([box(95,-35,180,36),box(-180,-26,-128,-8),box(-98,8,-60,36)])), [], None),
 140: (sea(band(-50,60),RED,GULF,BALTIC,HUDSON,MED,box(105,-8,125,25)), [], None),
 141: (sea(band(-55,62),RED,GULF,BALTIC,HUDSON,box(105,-8,125,18)), [], None),
 142: (soft(P([(-125,42),(-122,36),(-112,22),(-100,14),(-86,8),(-79,0),(-80,-6),(-75,-16),(-71,-22),(-73,-45),(-85,-45),(-95,-20),(-125,-5),(-130,15),(-130,38)]),2), [], None),
 143: (coast(1.6,box(94,-24,178,20)), [], None),
 144: (coast(1.6,box(98,-20,150,16)), [], None),
 145: (soft(U([coast(1.4,box(-13,30,12,69)),coast(1.2,box(-6,30,36,46)).union(MED.intersection(box(-5,36,20,45)).difference(box(3,37,8,40)))]),.3), [], None),
 146: (soft(U([box(130,38,142,52),box(141,43,163,61),box(163,54,180,64),box(-180,51,-158,60),box(-160,54,-135,60),box(20,68,48,73)]),1.5), [], None),
 147: (coast(1.3,U([box(-82,24,-66,45),box(-92,17,-86,23),box(-88,28,-81,31)])), [("델라웨어만",-75.2,39.1)], (-94, 15, -62, 47)),
 148: (coast(1.8,U([box(32,-30,180,32),box(-180,-26,-134,28),box(-112,0,-77,25)])), [], None),
 149: (sea(band(-42,45),RED,GULF,box(-180,40,-125,46)), [], None),
 150: (soft(U([box(-75,42,-50,70),box(-50,58,20,80),box(-12,50,12,62),box(20,68,60,80),box(135,42,180,68),box(-180,50,-130,70),BALTIC]),2), [], None),
}
q = lambda s: "'" + str(s).replace("'", "''") + "'"
out = ["-- tools/make_maps.py가 만든 파일. 직접 고치지 않는다. 육지 윤곽: Natural Earth (퍼블릭 도메인)",
       f"INSERT INTO meta VALUES ('map_land',{q(path(shift(LAND), .35))});"]
for key, area, tol in (("map_land_korea", box(122, 30.5, 135, 41.5), .03), ("map_land_europe", box(-18, 34, 32, 66), .08)):   # 사건 지도용
    out.append(f"INSERT INTO meta VALUES ('{key}',{q(path(shift(LAND50.intersection(area)), tol, 2))});")
for i, (area, pts, zoom) in A.items():
    pt = json.dumps([[n, (lo + 30) % 360, 90 - la] for n, lo, la in pts], ensure_ascii=False)
    z, zland, zarea = "NULL", "NULL", "NULL"
    if zoom:
        w, s, e, n = zoom; x = (w + 30) % 360
        z = q(json.dumps([x, 90 - n, e - w, n - s]))
        zland = q(path(shift(LAND50.intersection(box(*zoom))), .03, 2))
        zarea = q(path(shift(area.intersection(box(*zoom))), .02, 2))
    out.append(f"INSERT INTO habitats VALUES ({i},{q(path(shift(area), .3) if area else '')},{q(pt)},{z},{zland},{zarea});")
f = Path(__file__).resolve().parent.parent / "data" / "habitats.sql"
f.write_text("\n".join(out) + "\n", encoding="utf-8"); print(f, f.stat().st_size)
