-- 공통 코드. 화면에 보일 이름과 설명을 한곳에서 관리한다
INSERT INTO common_codes (group_code, code, name, note, sort_order) VALUES
('IUCN_STATUS','CR','위급','야생에서 멸종할 위험이 극히 높음',1),
('IUCN_STATUS','EN','위기','야생에서 멸종할 위험이 매우 높음',2),
('IUCN_STATUS','VU','취약','야생에서 멸종할 위험이 높음',3),
('IUCN_STATUS','NT','준위협','지금은 위협 범주가 아니지만 곧 들 수 있음',4),
('IUCN_STATUS','LC','관심대상','현재 멸종 위험이 낮음',5),
('IUCN_STATUS','DD','정보부족','자료가 모자라 평가할 수 없음',6),
('IUCN_STATUS','NE','미평가','아직 평가하지 않음',7),
('IUCN_STATUS','MIX','종별 상이','여러 종을 묶은 문서라 종마다 등급이 다름',8),
('SOURCE_GRADE','A','공식기관·학술','직접 조사했거나 공식 책임을 지는 곳의 자료',1),
('SOURCE_GRADE','B','언론·전문매체','취재나 전문성을 갖춘 언론, 매체, 단체의 자료',2),
('SOURCE_GRADE','C','위키·정리 사이트','누구나 고칠 수 있거나 다른 자료를 옮겨 정리한 곳의 자료',3);
