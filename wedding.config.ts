export const wedding = {
  couple: {
    groom: "홍길동",
    bride: "김소연",
  },
  dateTime: {
    iso: "2025-12-06T12:10:00+09:00",
    label: "2025년 12월 6일 토요일, 낮 12시 10분",
  },
  venue: {
    name: "더파크 하우스 1층 블루홀",
    address: "서울시 마포구 상암동 123-45",
    tel: "02-123-4567",
    lat: 37.5698,
    lng: 126.9770,
    naverMapUrl: "https://map.naver.com/v5/",
    kakaoNaviUrl: "https://map.kakao.com/",
    tmapUrl: "https://www.tmap.co.kr/",
  },
  gallery: [
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519741497671-91b17344fb4f?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522099247773-2875e585c0bd?q=80&w=1200&auto=format&fit=crop"
  ],
  transit: {
    subway: [
      "1호선 ○○역 하차 3번 출구 도보 5분",
      "○○역에서 2호선 환승 후 ○○역 하차"
    ],
    bus: [
      "간선: 100, 120, 200",
      "지선: 7011, 7013"
    ],
    parking: [
      "자체 주차장 (300대 수용)",
      "예식 당일 무료주차 2시간"
    ]
  },
  accounts: {
    groomSide: [
      { label: "신랑 홍길동", bank: "하나", number: "123-456789-10-111", holder: "홍길동" },
      { label: "신랑혼주 홍아버지", bank: "국민", number: "222222-03-123456", holder: "홍아버지" }
    ],
    brideSide: [
      { label: "신부 김소연", bank: "농협", number: "356-0000-1234-56", holder: "김소연" },
      { label: "신부혼주 김어머니", bank: "우리", number: "1002-333-444444", holder: "김어머니" }
    ]
  },
  receptions: [
    {
      title: "신랑 측 피로연",
      datetime: "2025년 11월 29일 (토) 오전 11시 30분",
      place: "○○웨딩 3층 연회장",
      address: "서울시 ○○구 ○○로 123",
      tel: "02-000-1111"
    },
    {
      title: "신부 측 피로연",
      datetime: "2025년 11월 30일 (일) 오후 5시",
      place: "△△문화센터",
      address: "경기도 △△시 △△로 77",
      tel: "031-222-3333"
    }
  ],
  contacts: {
    groom: [
      { role: "신랑", name: "홍길동", phone: "010-1234-5678" },
      { role: "아버지", name: "홍아버지", phone: "010-2222-3333" },
      { role: "어머니", name: "홍어머니", phone: "010-4444-5555" }
    ],
    bride: [
      { role: "신부", name: "김소연", phone: "010-9876-5432" },
      { role: "아버지", name: "김아버지", phone: "010-1111-2222" },
      { role: "어머니", name: "김어머니", phone: "010-3333-4444" }
    ]
  },
  music: {
    src: "/bgm.mp3" // place a bgm.mp3 under /public if you want music
  }
} as const;

export type WeddingConfig = typeof wedding;
