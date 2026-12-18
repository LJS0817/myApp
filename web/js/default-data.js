/**
 * 기본 오일(74종) 및 유화제(13종) 마스터 데이터
 * 출처: assets/data.csv, assets/Udata.csv
 * 추후 .php 전환 시 DB 테이블(isma_oils, isma_emulsifiers) 초기 시드 및 폴백으로 사용
 */
window.ISMA_DEFAULT_OILS = [
  {
    "id": 1,
    "korean": "녹차씨",
    "english": "Green Tea Seed Oil",
    "naoh": 0.137,
    "koh": 0.1918,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 8.0,
      "stearic": 2.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 71.0,
      "linoleic": 10.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 2,
    "korean": "님",
    "english": "Neem",
    "naoh": 0.1386,
    "koh": 0.1941,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 18.0,
      "stearic": 15.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 50.0,
      "linoleic": 15.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 3,
    "korean": "달맞이 꽃",
    "english": "Evening Primrose",
    "naoh": 0.1357,
    "koh": 0.19,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 6.2,
      "stearic": 2.2,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 13.0,
      "linoleic": 72.6,
      "linolenic": 9.1
    },
    "isDefault": true
  },
  {
    "id": 4,
    "korean": "돈지",
    "english": "Lard",
    "naoh": 0.1429,
    "koh": 0.2,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 26.0,
      "stearic": 14.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 44.0,
      "linoleic": 10.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 5,
    "korean": "동백",
    "english": "Camellia",
    "naoh": 0.1364,
    "koh": 0.191,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 8.0,
      "stearic": 2.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 86.0,
      "linoleic": 0.0,
      "linolenic": 4.0
    },
    "isDefault": true
  },
  {
    "id": 6,
    "korean": "땅콩 오일(낙화생)",
    "english": "Peanut",
    "naoh": 0.136,
    "koh": 0.1904,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 8.0,
      "stearic": 5.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 62.0,
      "linoleic": 23.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 7,
    "korean": "라놀린",
    "english": "Lanolin",
    "naoh": 0.0741,
    "koh": 0.1037,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 0.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 0.0,
      "linoleic": 0.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 8,
    "korean": "라우르산",
    "english": "Lauric Acid",
    "naoh": 0.2012,
    "koh": 0.2817,
    "fat": {
      "lauric": 100.0,
      "myristic": 0.0,
      "palmitic": 0.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 0.0,
      "linoleic": 0.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 9,
    "korean": "레드팜(팜)",
    "english": "Carotino CF-100",
    "naoh": 0.141,
    "koh": 0.1974,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 45.0,
      "stearic": 5.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 40.0,
      "linoleic": 10.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 10,
    "korean": "로즈힙",
    "english": "Rose Hip Seed",
    "naoh": 0.1379,
    "koh": 0.193,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 4.0,
      "stearic": 2.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 12.0,
      "linoleic": 46.0,
      "linolenic": 31.0
    },
    "isDefault": true
  },
  {
    "id": 11,
    "korean": "마카다미아",
    "english": "Macadamia",
    "naoh": 0.139,
    "koh": 0.1946,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 9.0,
      "stearic": 2.0,
      "palmitoleic": 22.0,
      "ricinoleic": 0.0,
      "oleic": 60.0,
      "linoleic": 3.0,
      "linolenic": 1.0
    },
    "isDefault": true
  },
  {
    "id": 12,
    "korean": "망고버터",
    "english": "Mango Butter",
    "naoh": 0.1371,
    "koh": 0.192,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 7.0,
      "stearic": 42.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 45.0,
      "linoleic": 3.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 13,
    "korean": "망고씨",
    "english": "Mango",
    "naoh": 0.128,
    "koh": 0.1792,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 8.0,
      "stearic": 27.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 52.0,
      "linoleic": 8.0,
      "linolenic": 1.0
    },
    "isDefault": true
  },
  {
    "id": 14,
    "korean": "메도우폼 오일",
    "english": "Meadowfoam",
    "naoh": 0.1207,
    "koh": 0.169,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 0.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 0.0,
      "linoleic": 0.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 15,
    "korean": "모링가",
    "english": "Moringa Oil",
    "naoh": 0.137,
    "koh": 0.192,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.1,
      "palmitic": 7.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 71.0,
      "linoleic": 2.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 16,
    "korean": "목화씨 기름",
    "english": "Cottonseed",
    "naoh": 0.1386,
    "koh": 0.194,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 25.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 15.0,
      "linoleic": 55.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 17,
    "korean": "미강",
    "english": "Rice Bran",
    "naoh": 0.128,
    "koh": 0.1792,
    "fat": {
      "lauric": 0.0,
      "myristic": 1.0,
      "palmitic": 22.0,
      "stearic": 3.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 43.0,
      "linoleic": 26.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 18,
    "korean": "미리스틴산",
    "english": "Myristic Acid",
    "naoh": 0.1767,
    "koh": 0.2474,
    "fat": {
      "lauric": 0.0,
      "myristic": 100.0,
      "palmitic": 0.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 0.0,
      "linoleic": 0.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 19,
    "korean": "밀랍",
    "english": "Beeswax",
    "naoh": 0.069,
    "koh": 0.0966,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 0.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 0.0,
      "linoleic": 0.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 20,
    "korean": "밍크 오일",
    "english": "Mink",
    "naoh": 0.14,
    "koh": 0.196,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 0.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 0.0,
      "linoleic": 0.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 21,
    "korean": "바바수",
    "english": "Babacu Oil",
    "naoh": 0.175,
    "koh": 0.245,
    "fat": {
      "lauric": 50.0,
      "myristic": 20.0,
      "palmitic": 11.0,
      "stearic": 4.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 10.0,
      "linoleic": 0.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 22,
    "korean": "바오밥",
    "english": "Baobab Seed",
    "naoh": 0.143,
    "koh": 0.202,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 23.0,
      "stearic": 4.9,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 36.0,
      "linoleic": 34.0,
      "linolenic": 2.6
    },
    "isDefault": true
  },
  {
    "id": 23,
    "korean": "바크리버터",
    "english": "Bacuri Butter",
    "naoh": 0.15,
    "koh": 0.211,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 70.26,
      "stearic": 0.0,
      "palmitoleic": 5.61,
      "ricinoleic": 0.0,
      "oleic": 24.13,
      "linoleic": 0.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 24,
    "korean": "보리지",
    "english": "Borage",
    "naoh": 0.1357,
    "koh": 0.19,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 10.0,
      "stearic": 4.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 20.0,
      "linoleic": 43.0,
      "linolenic": 5.0
    },
    "isDefault": true
  },
  {
    "id": 25,
    "korean": "브라질넛 오일",
    "english": "Brazil Nut Oil",
    "naoh": 0.14,
    "koh": 0.197,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.047,
      "palmitic": 18.13,
      "stearic": 13.17,
      "palmitoleic": 0.73,
      "ricinoleic": 0.0,
      "oleic": 47.02,
      "linoleic": 0.0,
      "linolenic": 15.2
    },
    "isDefault": true
  },
  {
    "id": 26,
    "korean": "부리티오일",
    "english": "Buriti Oil",
    "naoh": 0.149,
    "koh": 0.21,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 16.3,
      "stearic": 1.3,
      "palmitoleic": 0.4,
      "ricinoleic": 0.0,
      "oleic": 79.2,
      "linoleic": 1.4,
      "linolenic": 1.3
    },
    "isDefault": true
  },
  {
    "id": 27,
    "korean": "사카잉키",
    "english": "Sachainchi Seed",
    "naoh": 0.1345,
    "koh": 0.1883,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 4.0,
      "stearic": 3.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 10.0,
      "linoleic": 35.0,
      "linolenic": 48.0
    },
    "isDefault": true
  },
  {
    "id": 28,
    "korean": "살구씨",
    "english": "Apricot Kernel",
    "naoh": 0.135,
    "koh": 0.189,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 6.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 66.0,
      "linoleic": 27.0,
      "linolenic": 0.2
    },
    "isDefault": true
  },
  {
    "id": 29,
    "korean": "살버터",
    "english": "Sal Butter",
    "naoh": 0.1309,
    "koh": 0.1832,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 6.0,
      "stearic": 44.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 40.0,
      "linoleic": 2.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 30,
    "korean": "쉬어버터",
    "english": "Shea Butter",
    "naoh": 0.128,
    "koh": 0.1792,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 5.0,
      "stearic": 40.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 48.0,
      "linoleic": 6.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 31,
    "korean": "스윗아몬드",
    "english": "Sweet Almond",
    "naoh": 0.136,
    "koh": 0.1904,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 7.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 71.0,
      "linoleic": 18.0,
      "linolenic": 0.1
    },
    "isDefault": true
  },
  {
    "id": 32,
    "korean": "스윗아몬드 버터",
    "english": "Sweet Almond Butter",
    "naoh": 0.1343,
    "koh": 0.188,
    "fat": {
      "lauric": 0.0,
      "myristic": 1.0,
      "palmitic": 9.0,
      "stearic": 15.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 58.0,
      "linoleic": 16.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 33,
    "korean": "스테아린산",
    "english": "Stearic Acid",
    "naoh": 0.1511,
    "koh": 0.2116,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 0.0,
      "stearic": 58.0,
      "palmitoleic": 40.0,
      "ricinoleic": 0.0,
      "oleic": 0.0,
      "linoleic": 0.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 34,
    "korean": "씨벅턴베리",
    "english": "Sea Buckthorn Berry",
    "naoh": 0.136,
    "koh": 0.1904,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 31.3,
      "stearic": 1.1,
      "palmitoleic": 29.7,
      "ricinoleic": 0.0,
      "oleic": 28.4,
      "linoleic": 6.8,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 35,
    "korean": "아르간",
    "english": "Argan",
    "naoh": 0.136,
    "koh": 0.191,
    "fat": {
      "lauric": 0.0,
      "myristic": 1.0,
      "palmitic": 14.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 46.0,
      "linoleic": 34.0,
      "linolenic": 1.0
    },
    "isDefault": true
  },
  {
    "id": 36,
    "korean": "아마인",
    "english": "Linseed/flaxseed",
    "naoh": 0.1356,
    "koh": 0.1899,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 6.0,
      "stearic": 3.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 27.0,
      "linoleic": 13.0,
      "linolenic": 50.0
    },
    "isDefault": true
  },
  {
    "id": 37,
    "korean": "아보카도",
    "english": "Avocado",
    "naoh": 0.133,
    "koh": 0.1862,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 20.0,
      "stearic": 2.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 58.0,
      "linoleic": 12.0,
      "linolenic": 0.7
    },
    "isDefault": true
  },
  {
    "id": 38,
    "korean": "아보카도 버터",
    "english": "Avocado Butter",
    "naoh": 0.1339,
    "koh": 0.1875,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 21.0,
      "stearic": 10.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 53.0,
      "linoleic": 6.0,
      "linolenic": 2.0
    },
    "isDefault": true
  },
  {
    "id": 39,
    "korean": "안디로바",
    "english": "Andiroba",
    "naoh": 0.121,
    "koh": 0.17,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.33,
      "palmitic": 28.03,
      "stearic": 8.19,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 49.08,
      "linoleic": 11.03,
      "linolenic": 1.35
    },
    "isDefault": true
  },
  {
    "id": 40,
    "korean": "알로에버터",
    "english": "Aloe Butter",
    "naoh": 0.179,
    "koh": 0.251,
    "fat": {
      "lauric": 45.0,
      "myristic": 18.0,
      "palmitic": 8.0,
      "stearic": 3.0,
      "palmitoleic": 0.0,
      "ricinoleic": 6.0,
      "oleic": 7.0,
      "linoleic": 2.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 41,
    "korean": "에뮤 오일",
    "english": "Emu",
    "naoh": 0.1361,
    "koh": 0.1906,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 20.0,
      "stearic": 8.0,
      "palmitoleic": 3.0,
      "ricinoleic": 0.0,
      "oleic": 47.0,
      "linoleic": 20.0,
      "linolenic": 2.0
    },
    "isDefault": true
  },
  {
    "id": 42,
    "korean": "옥수수",
    "english": "Corn/Maize",
    "naoh": 0.136,
    "koh": 0.1904,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 12.0,
      "stearic": 2.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 32.0,
      "linoleic": 51.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 43,
    "korean": "올리브",
    "english": "Olive",
    "naoh": 0.134,
    "koh": 0.1876,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 10.0,
      "stearic": 5.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 75.0,
      "linoleic": 10.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 44,
    "korean": "우지(牛脂)",
    "english": "Butterfat/Cow",
    "naoh": 0.1619,
    "koh": 0.2266,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 27.0,
      "stearic": 12.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 29.0,
      "linoleic": 2.0,
      "linolenic": 1.0
    },
    "isDefault": true
  },
  {
    "id": 45,
    "korean": "월계수",
    "english": "Lauras nobilis",
    "naoh": 0.155,
    "koh": 0.217,
    "fat": {
      "lauric": 25.0,
      "myristic": 0.0,
      "palmitic": 15.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 31.0,
      "linoleic": 26.0,
      "linolenic": 1.0
    },
    "isDefault": true
  },
  {
    "id": 46,
    "korean": "월넛",
    "english": "Walnut",
    "naoh": 0.1353,
    "koh": 0.1894,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 7.0,
      "stearic": 2.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 18.0,
      "linoleic": 60.0,
      "linolenic": 12.0
    },
    "isDefault": true
  },
  {
    "id": 47,
    "korean": "윗점",
    "english": "Wheatgerm",
    "naoh": 0.131,
    "koh": 0.1834,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 17.1,
      "stearic": 2.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 17.0,
      "linoleic": 58.4,
      "linolenic": 9.2
    },
    "isDefault": true
  },
  {
    "id": 48,
    "korean": "일리프버터",
    "english": "Illipe Butter",
    "naoh": 0.1386,
    "koh": 0.194,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 17.0,
      "stearic": 45.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 35.0,
      "linoleic": 1.2,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 49,
    "korean": "차조기 오일",
    "english": "Perilla",
    "naoh": 0.1369,
    "koh": 0.1916,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 7.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 20.0,
      "linoleic": 13.0,
      "linolenic": 60.0
    },
    "isDefault": true
  },
  {
    "id": 50,
    "korean": "참기름",
    "english": "Sesame Seed",
    "naoh": 0.133,
    "koh": 0.1862,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 9.0,
      "stearic": 4.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 41.0,
      "linoleic": 45.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 51,
    "korean": "카나우바 왁스",
    "english": "Carnauba Wax",
    "naoh": 0.0611,
    "koh": 0.0856,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 0.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 0.0,
      "linoleic": 0.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 52,
    "korean": "카카오버터",
    "english": "Cocoa Butter",
    "naoh": 0.137,
    "koh": 0.1918,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 28.0,
      "stearic": 33.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 35.0,
      "linoleic": 3.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 53,
    "korean": "칸데릴라 왁스",
    "english": "Candelilla Wax",
    "naoh": 0.0382,
    "koh": 0.0535,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 0.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 0.0,
      "linoleic": 0.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 54,
    "korean": "캐(유채유)",
    "english": "Colza",
    "naoh": 0.124,
    "koh": 0.1736,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 5.0,
      "stearic": 3.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 55.0,
      "linoleic": 15.0,
      "linolenic": 3.0
    },
    "isDefault": true
  },
  {
    "id": 55,
    "korean": "코코넛",
    "english": "Coconut",
    "naoh": 0.19,
    "koh": 0.266,
    "fat": {
      "lauric": 45.0,
      "myristic": 15.0,
      "palmitic": 10.0,
      "stearic": 5.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 10.0,
      "linoleic": 0.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 56,
    "korean": "코쿰 버터",
    "english": "Kokum Butter",
    "naoh": 0.1357,
    "koh": 0.19,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 2.0,
      "stearic": 58.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 39.0,
      "linoleic": 0.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 57,
    "korean": "콩기름",
    "english": "Soybean",
    "naoh": 0.135,
    "koh": 0.189,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 10.0,
      "stearic": 5.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 25.0,
      "linoleic": 50.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 58,
    "korean": "쿠쿠이 넛 오일",
    "english": "Kukui Nut",
    "naoh": 0.135,
    "koh": 0.189,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 6.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 75.0,
      "linoleic": 19.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 59,
    "korean": "타마누",
    "english": "Tamanu",
    "naoh": 0.1357,
    "koh": 0.19,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 12.0,
      "stearic": 13.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 34.0,
      "linoleic": 38.0,
      "linolenic": 1.0
    },
    "isDefault": true
  },
  {
    "id": 60,
    "korean": "타조오일",
    "english": "Ostrich",
    "naoh": 0.139,
    "koh": 0.1946,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 20.0,
      "stearic": 8.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 50.0,
      "linoleic": 20.0,
      "linolenic": 2.0
    },
    "isDefault": true
  },
  {
    "id": 61,
    "korean": "터키올리브",
    "english": "Turkey Olive",
    "naoh": 0.134,
    "koh": 0.1876,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 10.0,
      "stearic": 5.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 75.0,
      "linoleic": 10.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 62,
    "korean": "팜",
    "english": "Palm",
    "naoh": 0.141,
    "koh": 0.1974,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 45.0,
      "stearic": 5.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 40.0,
      "linoleic": 10.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 63,
    "korean": "팔미트산",
    "english": "Palmitic Acid",
    "naoh": 0.1574,
    "koh": 0.2204,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 100.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 0.0,
      "linoleic": 0.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 64,
    "korean": "팜 커널",
    "english": "Palm Kernel",
    "naoh": 0.156,
    "koh": 0.2184,
    "fat": {
      "lauric": 48.0,
      "myristic": 14.0,
      "palmitic": 8.0,
      "stearic": 3.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 15.0,
      "linoleic": 2.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 65,
    "korean": "패션프루츠",
    "english": "Passionfruit",
    "naoh": 0.128,
    "koh": 0.18,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 8.0,
      "stearic": 2.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 20.0,
      "linoleic": 63.0,
      "linolenic": 5.0
    },
    "isDefault": true
  },
  {
    "id": 66,
    "korean": "포도씨",
    "english": "Grapeseed",
    "naoh": 0.1265,
    "koh": 0.1771,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 8.0,
      "stearic": 4.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 20.0,
      "linoleic": 68.0,
      "linolenic": 0.5
    },
    "isDefault": true
  },
  {
    "id": 67,
    "korean": "프라칵시",
    "english": "Pracaxi",
    "naoh": 0.132,
    "koh": 0.185,
    "fat": {
      "lauric": 1.0,
      "myristic": 0.0,
      "palmitic": 2.0,
      "stearic": 2.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 45.0,
      "linoleic": 4.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 68,
    "korean": "피마자",
    "english": "Castor",
    "naoh": 0.1286,
    "koh": 0.18,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 0.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 90.0,
      "oleic": 4.0,
      "linoleic": 4.0,
      "linolenic": 0.3
    },
    "isDefault": true
  },
  {
    "id": 69,
    "korean": "해바라기",
    "english": "Sunflower Seed",
    "naoh": 0.134,
    "koh": 0.1876,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 6.0,
      "stearic": 3.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 33.0,
      "linoleic": 56.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 70,
    "korean": "햄프(청삼/대마유)",
    "english": "Hemp Seed",
    "naoh": 0.1345,
    "koh": 0.1883,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 6.0,
      "stearic": 2.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 12.0,
      "linoleic": 57.0,
      "linolenic": 21.0
    },
    "isDefault": true
  },
  {
    "id": 71,
    "korean": "헤이질넛",
    "english": "Hazelnut",
    "naoh": 0.1356,
    "koh": 0.1898,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 5.5,
      "stearic": 2.3,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 75.0,
      "linoleic": 10.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 72,
    "korean": "호박씨",
    "english": "Pumpkin Seed",
    "naoh": 0.1331,
    "koh": 0.1863,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 11.0,
      "stearic": 8.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 33.0,
      "linoleic": 50.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 73,
    "korean": "호호바",
    "english": "Jojoba",
    "naoh": 0.069,
    "koh": 0.0966,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 2.0,
      "stearic": 0.0,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 13.0,
      "linoleic": 0.0,
      "linolenic": 0.0
    },
    "isDefault": true
  },
  {
    "id": 74,
    "korean": "홍화씨",
    "english": "Safflower",
    "naoh": 0.136,
    "koh": 0.1904,
    "fat": {
      "lauric": 0.0,
      "myristic": 0.0,
      "palmitic": 7.0,
      "stearic": 2.4,
      "palmitoleic": 0.0,
      "ricinoleic": 0.0,
      "oleic": 15.0,
      "linoleic": 75.0,
      "linolenic": 0.055
    },
    "isDefault": true
  }
];

window.ISMA_DEFAULT_EMULSIFIERS = [
  {
    "id": 1,
    "korean": "Olivem 1000",
    "english": "Cetearyl(Sorbitan) olivate",
    "isDefault": true
  },
  {
    "id": 2,
    "korean": "Olivem 900",
    "english": "Sorbitan olivate",
    "isDefault": true
  },
  {
    "id": 3,
    "korean": "Olivem 800",
    "english": "Ceteareth-6 olivate",
    "isDefault": true
  },
  {
    "id": 4,
    "korean": "Olivem 700",
    "english": "Peg-4 olivate",
    "isDefault": true
  },
  {
    "id": 5,
    "korean": "Olivem 400",
    "english": "Sodium PEG-7 olivate oil carboxylate",
    "isDefault": true
  },
  {
    "id": 6,
    "korean": "Olivem 300",
    "english": "Olive oil PEG-7 ester",
    "isDefault": true
  },
  {
    "id": 7,
    "korean": "Olivem LC",
    "english": "Cetyl(Sorbitan) palmitate / Sorbitan Olivate",
    "isDefault": true
  },
  {
    "id": 8,
    "korean": "아리셀",
    "english": "Glyceryl sterate & PEG-100 stearate",
    "isDefault": true
  },
  {
    "id": 9,
    "korean": "세틸알콜",
    "english": "Cethyl stearyl alcohol",
    "isDefault": true
  },
  {
    "id": 10,
    "korean": "하이셀",
    "english": "Hydroxy echylcelluulose",
    "isDefault": true
  },
  {
    "id": 11,
    "korean": "쟁탄검",
    "english": "Xanthan Gum",
    "isDefault": true
  },
  {
    "id": 12,
    "korean": "카보폴프리젤",
    "english": "Carbopol pre-gel",
    "isDefault": true
  },
  {
    "id": 13,
    "korean": "비즈왁스",
    "english": "Bess-Wax",
    "isDefault": true
  }
];
