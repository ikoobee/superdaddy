/* 疫苗字典：free=免疫规划(一类/必打) vs 自费(二类)；
   自费项加 why(收益)/rank(推荐度 高|中|参考)，口径=儿保科普通行说法，非医疗建议 */
SD.DATA = SD.DATA || {}; SD.DATA.vaccine = [
  { "name": "乙肝疫苗", "free": true, "doses": [{ "d": 1, "ageM": 0 }, { "d": 2, "ageM": 1 }, { "d": 3, "ageM": 6 }], "why": "防乙肝——母婴阻断关键，免疫规划必打" },
  { "name": "卡介苗", "free": true, "doses": [{ "d": 1, "ageM": 0 }], "why": "防结核性脑膜炎/粟粒性肺结核，免疫规划必打" },
  { "name": "脊灰疫苗", "free": true, "doses": [{ "d": 1, "ageM": 2 }, { "d": 2, "ageM": 3 }, { "d": 3, "ageM": 4 }], "why": "防小儿麻痹症，免疫规划必打" },
  { "name": "百白破", "free": true, "doses": [{ "d": 1, "ageM": 3 }, { "d": 2, "ageM": 4 }, { "d": 3, "ageM": 5 }, { "d": 4, "ageM": 18 }], "why": "防百日咳/白喉/破伤风，免疫规划必打" },
  { "name": "麻腮风", "free": true, "doses": [{ "d": 1, "ageM": 8 }, { "d": 2, "ageM": 18 }], "why": "防麻疹/腮腺炎/风疹，免疫规划必打" },
  { "name": "乙脑减毒", "free": true, "doses": [{ "d": 1, "ageM": 8 }, { "d": 2, "ageM": 24 }], "why": "防流行性乙型脑炎，免疫规划必打" },
  { "name": "A群流脑", "free": true, "doses": [{ "d": 1, "ageM": 6 }, { "d": 2, "ageM": 9 }], "why": "防流行性脑脊髓膜炎，免疫规划必打" },
  { "name": "甲肝减毒", "free": true, "doses": [{ "d": 1, "ageM": 18 }], "why": "防甲型肝炎，免疫规划必打" },
  { "name": "水痘疫苗", "free": false, "rank": "高", "why": "水痘传染性极强，幼儿园易爆发；接种可大幅降低感染与重症风险", "doses": [{ "d": 1, "ageM": 12 }, { "d": 2, "ageM": 36 }] },
  { "name": "手足口疫苗(EV71)", "free": false, "rank": "高", "why": "EV71 是手足口重症的主要病原，接种显著降低重症手足口风险", "doses": [{ "d": 1, "ageM": 6 }, { "d": 2, "ageM": 7 }] },
  { "name": "流感疫苗", "free": false, "rank": "高", "why": "6 月龄起每年一剂；体质弱/入园前尤建议，减轻流感季节发热负担", "doses": [{ "d": 1, "ageM": 6 }] },
  { "name": "口服轮状", "free": false, "rank": "中", "why": "防轮状病毒秋季腹泻，减少脱水/住院风险；接种窗口随月龄收窄", "doses": [{ "d": 1, "ageM": 2 }, { "d": 2, "ageM": 4 }] },
  { "name": "五联疫苗", "free": false, "rank": "中", "why": "百白破+脊灰+流感嗜血杆菌合一，12 针省到 4 针，减少往返与宝宝扎针", "doses": [{ "d": 1, "ageM": 2 }, { "d": 2, "ageM": 3 }, { "d": 3, "ageM": 4 }, { "d": 4, "ageM": 18 }] },
  { "name": "肺炎13价", "free": false, "rank": "中", "why": "防肺炎链球菌侵袭性疾病（肺炎/中耳炎/脑膜炎），窗口期紧建议早定", "doses": [{ "d": 1, "ageM": 2 }, { "d": 2, "ageM": 4 }, { "d": 3, "ageM": 6 }] },
  { "name": " Hib疫苗", "free": false, "rank": "中", "why": "防流感嗜血杆菌脑膜炎/肺炎，已选五联者无需单独打", "doses": [{ "d": 1, "ageM": 2 }, { "d": 2, "ageM": 3 }, { "d": 3, "ageM": 4 }] }
];
