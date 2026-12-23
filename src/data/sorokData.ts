export const SOROK_ASSETS = {
  logo: '/assets/aistudio/_____________1_7b97375b.jpg',
  logoEmblem: '/assets/aistudio/_____________3_5fae8d07.jpg',
  heroStillLife: '/src/assets/images/hero_sorok_stilllife_1798001235422.jpg',
  // Real Soroksorok mini cakes
  matchaMini: '/assets/aistudio/KakaoTalk_20261223_134425942_18_0f6a69b4.jpg',
  blueberryMini: '/assets/aistudio/KakaoTalk_20261223_134425942_16_8aecbc20.jpg',
  blackSesameMini: '/assets/aistudio/KakaoTalk_20261223_134425942_19_4b3effe1.jpg',
  sweetPumpkinMini: '/assets/aistudio/KakaoTalk_20261223_134425942_17_6fd705b5.jpg',
  // Real Soroksorok whole cakes
  blackSesameWhole: '/assets/aistudio/KakaoTalk_20261223_134425942_07_c4dfeb5e.jpg',
  sweetPumpkinWhole: '/assets/aistudio/KakaoTalk_20261223_134425942_23_a09d1e2a.jpg',
  blueberryWhole: '/assets/aistudio/KakaoTalk_20261223_134425942_24_ffbce085.jpg',
  // Real assorted sets & desserts
  cakeAssortment5: '/assets/aistudio/KakaoTalk_20261223_134425942_21_c914a759.jpg',
  cakeSet3: '/assets/aistudio/KakaoTalk_20261223_134425942_22_98c83dce.jpg',
  showcase: '/assets/aistudio/KakaoTalk_20261223_134425942_15_bd684de2.jpg',
  castellaBoxes: '/assets/aistudio/KakaoTalk_20261223_134425942_06_0ece5539.jpg',
  // Real gift sets & celebration tteok
  bojagiSet: '/assets/aistudio/KakaoTalk_20261223_134425942_08_57204405.jpg',
  celebrationTable: '/assets/aistudio/KakaoTalk_20261223_134425942_11_812a891f.jpg',
  susuPatteok: '/assets/aistudio/KakaoTalk_20261223_134425942_09_d6b8f0ea.jpg',
  flowerJeolpyeon: '/assets/aistudio/KakaoTalk_20261223_134425942_10_37d62855.jpg',
  // Real process, storefront & business card
  redBeanPot: '/assets/aistudio/KakaoTalk_20261223_134425942_04_1401243c.jpg',
  storefront: '/assets/aistudio/KakaoTalk_20261223_134425942_12_7e05e8f5.jpg',
  businessCard: '/assets/aistudio/KakaoTalk_20261223_134425942_13_fffedf24.jpg',
} as const;

export const STORE_INFO = {
  brandName: '소록소록',
  tagline: '예쁘고 맛있는 퓨전디저트 답례품 전문점',
  phone: '070-7576-4077',
  instagram: '@_.soroksorok._',
  instagramUrl: 'https://www.instagram.com/_.soroksorok._/',
  address: '경기도 시흥시 플랑드르 1075호',
  parking: '플랑드르 건물 내 주차 가능',
  hours: '월–금 10:00 – 19:00',
  closed: '주말(토·일) 정기 휴무 · 당일 준비 수량 소진 시 조기 마감',
} as const;

export interface CoreValue {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'rice' | 'leaf' | 'gift';
}

export const CORE_VALUES: CoreValue[] = [
  {
    index: '01.',
    title: '매일 소량씩 찌기',
    subtitle: '당일 제작 · 당일 섭취 원칙',
    description:
      '신선한 국내산 쌀을 사용해 매장에서 소량씩 정성껏 쪄냅니다. 가장 촉촉하고 부드러운 식감을 그대로 전해드리기 위해 하루 준비 수량만 만듭니다.',
    icon: 'rice',
  },
  {
    index: '02.',
    title: '당도 조절·천연 재료',
    subtitle: '물리지 않는 단맛의 균형',
    description:
      '정제 설탕을 줄이고 직접 삶은 팥과 단호박, 말차, 블루베리, 흑임자 본연의 풍미를 살립니다. 어른부터 아이까지 편안하게 즐길 수 있는 디저트를 빚습니다.',
    icon: 'leaf',
  },
  {
    index: '03.',
    title: '정성스러운 포장 설계',
    subtitle: '열어보는 순간까지 온기 있게',
    description:
      '투명 케이크 리본 포장부터 고급 실크 보자기, 글자 백설기와 감사 띠지까지. 백일·돌·생신 등 소중한 날의 격에 어울리도록 단정하게 담아 건넵니다.',
    icon: 'gift',
  },
];

export interface SignatureCakeItem {
  id: string;
  name: string;
  badge?: string;
  price: string;
  unit: string;
  description: string;
  pairing: string;
  miniImage: string;
  wholeImage?: string;
  imageAlt: string;
}

export const SIGNATURE_CAKES: SignatureCakeItem[] = [
  {
    id: 'black-sesame-cake',
    name: '흑임자 떡케이크',
    price: '7,000원',
    unit: '미니 / 홀 케이크 예약',
    description:
      '고소한 흑임자 크럼블과 부드러운 크림, 쫄깃한 흑임자 쌀 시트의 조화. 달지 않고 담백해 부모님 선물로도 특히 사랑받습니다.',
    pairing: '구운 보리·우엉차 추천',
    miniImage: SOROK_ASSETS.blackSesameMini,
    wholeImage: SOROK_ASSETS.blackSesameWhole,
    imageAlt: '소록소록 흑임자 크럼블과 흑임자 크림이 올라간 흑임자 떡케이크',
  },
  {
    id: 'sweet-pumpkin-cake',
    name: '단호박 떡케이크',
    badge: '인기 1위',
    price: '7,000원',
    unit: '미니 / 홀 케이크 예약',
    description:
      '담백하고 은은한 단맛의 단호박 소스와 소보로 크럼블이 어우러진 소록소록 1위 메뉴입니다.',
    pairing: '따뜻한 곡물차 추천',
    miniImage: SOROK_ASSETS.sweetPumpkinMini,
    wholeImage: SOROK_ASSETS.sweetPumpkinWhole,
    imageAlt: '단호박 크럼블과 부드러운 크림 층이 보이는 소록소록 단호박 떡케이크',
  },
  {
    id: 'blueberry-cake',
    name: '블루베리 떡케이크',
    price: '매장 문의',
    unit: '미니 / 홀 케이크 예약',
    description:
      '상큼한 블루베리 필링과 부드러운 크림, 폭신한 쌀 시트가 층층이 어우러져 산뜻하게 즐기기 좋은 퓨전 떡케이크입니다.',
    pairing: '제주 세작 녹차 추천',
    miniImage: SOROK_ASSETS.blueberryMini,
    wholeImage: SOROK_ASSETS.blueberryWhole,
    imageAlt: '생 블루베리와 깔끔한 크림이 어우러진 소록소록 블루베리 떡케이크',
  },
  {
    id: 'matcha-cake',
    name: '말차 떡케이크',
    price: '매장 문의',
    unit: '미니 / 홀 케이크 예약',
    description:
      '깊고 쌉싸름한 말차 파우더를 고르게 올린 떡케이크로, 크림의 부드러움과 말차 본연의 향긋한 여운이 깔끔하게 이어집니다.',
    pairing: '하동 쑥차 · 녹차 추천',
    miniImage: SOROK_ASSETS.matchaMini,
    imageAlt: '고운 말차 가루를 얹은 소록소록 말차 떡케이크',
  },
];

export interface RiceDessertFeature {
  id: string;
  name: string;
  price: string;
  description: string;
  note: string;
}

export const RICE_DESSERT_FEATURES: RiceDessertFeature[] = [
  {
    id: 'rice-castella',
    name: '쌀찜카스테라',
    price: '15,000원',
    description:
      '밀가루 빵이 아닌 쌀로 쪄내 결이 촉촉하고 편안하게 즐길 수 있는 카스테라입니다. 초코·흑임자 등 다양한 맛으로 리본 선물박스에 정갈하게 담아드립니다.',
    note: '개별 포장 · 선물박스 구성 가능',
  },
  {
    id: 'soso-jelly',
    name: '소소젤리',
    price: '7,500원',
    description:
      '계속 손이 가는 천연 수제 젤리로, 과일의 상큼한 맛과 깔끔한 단맛을 담아 아이 간식이나 답례 곁들임으로 인기가 많습니다.',
    note: '천연 수제 젤리 · 매장 인기 메뉴',
  },
  {
    id: 'oranda',
    name: '수제 오란다',
    price: '매장 문의',
    description:
      '이에 붙지 않고 부드럽게 부서지도록 조청과 견과류 비율을 세심하게 잡은 수제 오란다입니다. 답례품 구성에 함께 담기 좋은 간식입니다.',
    note: '개별 포장 · 대량 답례 상담 가능',
  },
];

export type DailyCategory = '전체' | '떡케이크' | '쌀 디저트' | '백일·돌 답례';

export interface DailyTteokItem {
  id: string;
  name: string;
  category: Exclude<DailyCategory, '전체'>;
  sweetness: string;
  note: string;
  price: string;
  preOrderNote?: string;
}

export const DAILY_LINEUP: DailyTteokItem[] = [
  {
    id: 'daily-black-sesame-cake',
    name: '흑임자 떡케이크',
    category: '떡케이크',
    sweetness: '당도 낮음',
    note: '고소한 흑임자 크럼블과 크림의 조화',
    price: '7,000원',
    preOrderNote: '홀 케이크 사전 예약',
  },
  {
    id: 'daily-pumpkin-cake',
    name: '단호박 떡케이크',
    category: '떡케이크',
    sweetness: '담백·달달',
    note: '소록소록 인기 1위 단호박 크럼블 떡케이크',
    price: '7,000원',
    preOrderNote: '홀 케이크 사전 예약',
  },
  {
    id: 'daily-blueberry-cake',
    name: '블루베리 떡케이크',
    category: '떡케이크',
    sweetness: '상큼·부드러움',
    note: '상큼한 블루베리 필링과 부드러운 크림 층',
    price: '매장 문의',
    preOrderNote: '홀 케이크 사전 예약',
  },
  {
    id: 'daily-matcha-cake',
    name: '말차 떡케이크',
    category: '떡케이크',
    sweetness: '당도 낮음',
    note: '은은하고 깊은 말차 풍미의 퓨전 떡케이크',
    price: '매장 문의',
    preOrderNote: '홀 케이크 사전 예약',
  },
  {
    id: 'daily-rice-castella',
    name: '쌀찜카스테라',
    category: '쌀 디저트',
    sweetness: '당도 낮음',
    note: '빵이 아닌 쌀로 만든 촉촉한 수제 찜 카스테라',
    price: '15,000원',
    preOrderNote: '리본 선물박스 가능',
  },
  {
    id: 'daily-soso-jelly',
    name: '소소젤리',
    category: '쌀 디저트',
    sweetness: '상큼·깔끔',
    note: '계속 손이 가는 천연 수제 과일 젤리',
    price: '7,500원',
  },
  {
    id: 'daily-oranda',
    name: '수제 오란다',
    category: '쌀 디저트',
    sweetness: '당도 조절',
    note: '견과류와 조청으로 부드럽게 만든 수제 오란다',
    price: '매장 문의',
    preOrderNote: '답례·선물 구성 가능',
  },
  {
    id: 'daily-baekil-dol',
    name: '백일떡 · 돌 답례품',
    category: '백일·돌 답례',
    sweetness: '맞춤 구성',
    note: '글자 백설기 · 수수팥떡 · 오색 꽃절편 · 실크 보자기 포장',
    price: '별도 견적',
    preOrderNote: '최소 5일 전 예약 권장',
  },
];

export interface GiftSetItem {
  id: string;
  name: string;
  occasion: string;
  composition: string;
  price: string;
  leadTime: string;
}

export const GIFT_SETS: GiftSetItem[] = [
  {
    id: 'gift-baekil',
    name: '백일떡 · 생일 상차림 세트',
    occasion: '백일 · 첫돌 · 가족 기념일',
    composition: '축생일·사랑해·하트 글자 백설기, 직접 삶은 팥으로 빚은 수수팥떡, 오색 꽃절편',
    price: '별도 견적',
    leadTime: '최소 5일 전 예약 권장',
  },
  {
    id: 'gift-dol',
    name: '돌 답례품 · 보자기 포장 세트',
    occasion: '돌잔치 · 어린이집 · 감사 답례',
    composition: '실크 보자기 포장 또는 리본 선물박스 · 오란다·쌀찜카스테라 자유 구성',
    price: '별도 견적',
    leadTime: '수량별 상담 · 5~7일 전 예약',
  },
  {
    id: 'gift-whole-cake',
    name: '홀 떡케이크 · 디저트 선물',
    occasion: '생신 · 기념일 · 명절 인사',
    composition: '흑임자·단호박·블루베리·말차 홀 떡케이크 리본 포장 및 미니 세트 3·5종',
    price: '별도 견적',
    leadTime: '평일 픽업 기준 3일 전 예약',
  },
];

export const STORAGE_TIPS = [
  {
    title: '당일 제작 · 당일 섭취',
    detail: '떡케이크 특성상 만든 당일에 드실 때 가장 부드럽고 촉촉합니다.',
  },
  {
    title: '시원한 실온 보관 (22–24℃)',
    detail: '냉장 보관하시면 떡이 굳어 식감이 저하되므로 냉장 보관은 절대 피해 주세요.',
  },
  {
    title: '남은 케이크는 냉동 보관',
    detail: '밀봉 후 냉동해 두셨다가 떡은 물 한 컵과 전자레인지로, 크림은 냉장·자연 해동해 드세요.',
  },
  {
    title: '더 맛있게 즐기는 팁',
    detail: '드시기 전 냉장고에 5–10분 정도 살짝 넣었다 꺼내시면 시원한 크림과 함께 드실 수 있습니다.',
  },
] as const;

export interface TrustMetric {
  value: string;
  label: string;
  context: string;
}

export const TRUST_METRICS: TrustMetric[] = [
  {
    value: '100%',
    label: '당일 제작 · 당일 섭취',
    context: '소량씩 쪄내어 가장 부드러운 상태로 전달',
  },
  {
    value: '22–24℃',
    label: '최적 실온 보관 안내',
    context: '냉장 보관 대신 시원한 실온 보관 권장',
  },
  {
    value: '월–금',
    label: '10:00 – 19:00 운영',
    context: '당일 준비 수량 소진 시 조기 마감',
  },
  {
    value: '맞춤',
    label: '백일떡 · 돌 답례품',
    context: '보자기·리본 포장 및 문구 상담',
  },
];

export const ONEDAY_CLASS_POINTS = [
  {
    title: '소규모 맞춤 수업',
    detail: '처음 만들어 보시는 분도 편안하게 따라오실 수 있도록 소수 인원으로 차근차근 진행합니다.',
  },
  {
    title: '떡케이크 · 쌀 디저트 품목',
    detail: '시즌과 희망 품목에 맞춰 직접 찌고 꾸미는 떡케이크 및 쌀 디저트 클래스를 운영합니다.',
  },
  {
    title: '완성품 포장 & 일정 조율',
    detail: '직접 만드신 디저트는 예쁘게 포장해 가져가시며, 평일·희망 일정은 문의로 조율합니다.',
  },
] as const;

export const INQUIRY_TYPES = [
  '백일떡 · 돌 답례품 주문',
  '떡케이크 예약 (미니 · 홀)',
  '쌀찜카스테라 · 오란다 · 소소젤리 문의',
  '원데이 클래스 문의',
  '매장 픽업 및 기타 문의',
] as const;
