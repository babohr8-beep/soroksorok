import { useState } from 'react';
import { Header } from './components/Header';
import {
  ArrowRightIcon,
  BojagiIcon,
  RiceGrainIcon,
  TeaLeafIcon,
} from './components/Icons';
import { InquirySection } from './components/InquirySection';
import { Reveal } from './components/Reveal';
import { SafeImage } from './components/SafeImage';
import {
  CORE_VALUES,
  DAILY_LINEUP,
  GIFT_SETS,
  ONEDAY_CLASS_POINTS,
  RICE_DESSERT_FEATURES,
  SIGNATURE_CAKES,
  SOROK_ASSETS,
  STORAGE_TIPS,
  STORE_INFO,
  TRUST_METRICS,
  type DailyCategory,
} from './data/sorokData';

const DAILY_CATEGORIES: DailyCategory[] = [
  '전체',
  '떡케이크',
  '쌀 디저트',
  '백일·돌 답례',
];

function CoreValueIcon({ icon }: { icon: 'rice' | 'leaf' | 'gift' }) {
  if (icon === 'rice') return <RiceGrainIcon className="w-6 h-6 text-[#A86452]" />;
  if (icon === 'leaf') return <TeaLeafIcon className="w-6 h-6 text-[#2B332C]" />;
  return <BojagiIcon className="w-6 h-6 text-[#A86452]" />;
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<DailyCategory>('전체');
  const [cakeView, setCakeView] = useState<'mini' | 'whole'>('mini');
  const [prefillType, setPrefillType] = useState('');
  const [prefillNote, setPrefillNote] = useState('');

  const filteredLineup =
    activeCategory === '전체'
      ? DAILY_LINEUP
      : DAILY_LINEUP.filter((item) => item.category === activeCategory);

  const jumpToInquiry = (type: string, note: string) => {
    setPrefillType(type);
    setPrefillNote(note);
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F7F4EE] text-[#2B332C]">
      <Header />

      <main>
        {/* 1. Hero Section — Serene sunlit still-life with NO people */}
        <section className="relative min-h-[100svh] flex items-end lg:items-center pt-20 pb-12 md:pt-28 md:pb-20 overflow-hidden">
          <div className="absolute inset-0">
            <SafeImage
              src={SOROK_ASSETS.heroStillLife}
              alt="따뜻한 아침 햇살이 드는 공간에 놓인 소록소록 떡 디저트와 매화 가지, 차 한 잔"
              loading="eager"
              fallbackTitle="소록소록"
              className="h-full w-full object-cover object-[76%_center]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#F7F4EE]/42 via-[#F7F4EE]/10 to-transparent md:bg-gradient-to-r md:from-[#F7F4EE]/36 md:via-transparent md:to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 md:px-8">
            <div className="glass-hero-panel rounded-[24px] p-7 sm:p-9 md:p-12 max-w-[560px]">
              <p className="text-xs font-medium tracking-[0.14em] text-[#A86452]">
                {STORE_INFO.tagline}
              </p>

              <h1 className="mt-4 font-display text-[clamp(2rem,4.1vw,3.15rem)] font-medium leading-[1.28] tracking-[-0.02em] text-[#2B332C]">
                쌀이 익는 고요한 시간,
                <br />
                오늘의 마음을 빚습니다.
              </h1>

              <p className="mt-5 text-[15px] md:text-base leading-[1.78] text-[#2B332C]/82 max-w-[44ch]">
                소량씩 정성껏 쪄내는 흑임자·단호박·블루베리·말차 떡케이크와
                쌀찜카스테라, 오란다, 소소젤리. 소중한 날의 백일떡과 돌 답례품까지 단정하게 담아 전합니다.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#inquiry"
                  className="min-h-12 inline-flex items-center justify-center gap-2 rounded-full bg-[#A86452] px-7 py-3 text-sm font-medium text-[#F7F4EE] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#2B332C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86452]"
                >
                  <span>주문·예약 문의</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
                <a
                  href="#menu"
                  className="min-h-12 inline-flex items-center justify-center px-3 py-2 text-sm font-medium text-[#2B332C] whitespace-nowrap shrink-0 border-b border-[#2B332C]/30 transition-colors duration-200 hover:border-[#A86452] hover:text-[#A86452]"
                >
                  메뉴 살펴보기
                </a>
              </div>

              <div className="mt-8 pt-5 border-t border-[#2B332C]/12 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6E6A63]">
                <span>경기도 시흥시 플랑드르 1075호</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{STORE_INFO.hours}</span>
                <span aria-hidden="true">·</span>
                <span>소진 시 조기 마감</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Brand Signature Emblem & Core Values */}
        <section id="philosophy" className="py-20 md:py-28 lg:py-32 subtle-grain">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5 flex justify-center lg:justify-start">
                  <div className="glass-panel rounded-[28px] p-8 sm:p-10 md:p-12 inline-flex flex-col items-center">
                    <img
                      src={SOROK_ASSETS.logoEmblem}
                      alt="소록소록 공식 엠블럼 로고"
                      className="w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 object-contain logo-ink-blend"
                    />
                    <span className="mt-2 font-display text-xl tracking-[0.14em] text-[#2B332C]">
                      소록소록
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
                  <p className="text-xs font-medium tracking-[0.14em] text-[#A86452]">
                    소록소록의 세 가지 약속
                  </p>
                  <h2 className="font-display text-3xl md:text-[38px] font-medium leading-[1.32] tracking-[-0.015em] text-[#2B332C]">
                    오래도록 기억되는 맛은
                    <br />
                    기본을 지키는 정직함에서 시작됩니다.
                  </h2>
                  <p className="text-[15px] leading-[1.82] text-[#6E6A63] max-w-xl mx-auto lg:mx-0">
                    고운 벼 이삭과 절구의 마음을 담은 소록소록의 표식처럼,
                    작은 떡 하나에도 정성과 온도를 아끼지 않습니다.
                    일상의 다과부터 소중한 날의 선물, 직접 빚는 원데이 클래스까지 편안하게 함께합니다.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {CORE_VALUES.map((item, idx) => (
                <Reveal key={item.index} delayMs={idx * 90}>
                  <article className="glass-panel h-full rounded-[22px] p-7 lg:p-9 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-medium text-[#A86452] tabular-nums">
                          {item.index}
                        </span>
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F7F4EE]/90 border border-[#2B332C]/8">
                          <CoreValueIcon icon={item.icon} />
                        </span>
                      </div>

                      <h3 className="mt-7 font-display text-xl md:text-[22px] font-medium text-[#2B332C]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#A86452] font-medium">
                        {item.subtitle}
                      </p>
                      <p className="mt-4 text-[15px] leading-[1.78] text-[#6E6A63]">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Signature Tteok Cakes & Real Store Photos */}
        <section
          id="menu"
          className="py-20 md:py-28 lg:py-32 border-t border-[#2B332C]/8 bg-[#F2EDE4]/55"
        >
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-xl">
                <p className="text-xs font-medium tracking-[0.14em] text-[#A86452]">
                  시그니처 떡케이크
                </p>
                <h2 className="mt-3 font-display text-3xl md:text-[38px] font-medium leading-[1.32] tracking-[-0.015em] text-[#2B332C]">
                  매일 소량씩 정성껏 완성하는
                  <br />
                  소록소록의 퓨전 떡케이크
                </h2>
              </div>

              {/* Mini / Whole toggle */}
              <div
                role="tablist"
                aria-label="떡케이크 크기 선택"
                className="inline-flex items-center gap-1 rounded-full bg-[#2B332C]/7 p-1 self-start md:self-auto"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={cakeView === 'mini'}
                  onClick={() => setCakeView('mini')}
                  className={`min-h-9 rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    cakeView === 'mini'
                      ? 'bg-[#2B332C] text-[#F7F4EE]'
                      : 'text-[#2B332C]/75 hover:text-[#2B332C]'
                  }`}
                >
                  미니 떡케이크
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={cakeView === 'whole'}
                  onClick={() => setCakeView('whole')}
                  className={`min-h-9 rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    cakeView === 'whole'
                      ? 'bg-[#2B332C] text-[#F7F4EE]'
                      : 'text-[#2B332C]/75 hover:text-[#2B332C]'
                  }`}
                >
                  홀 떡케이크
                </button>
              </div>
            </Reveal>

            {/* Real Cake Photo Grid */}
            <div className="mt-12 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SIGNATURE_CAKES.map((item, idx) => {
                const displayImg =
                  cakeView === 'whole' && item.wholeImage
                    ? item.wholeImage
                    : item.miniImage;
                return (
                  <Reveal key={item.id} delayMs={idx * 75}>
                    <article className="glass-panel group h-full rounded-[22px] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9E4DC]">
                        <SafeImage
                          src={displayImg}
                          alt={item.imageAlt}
                          fallbackTitle={item.name}
                          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="flex flex-1 flex-col p-5 lg:p-6">
                        <div className="flex items-center gap-2 text-xs text-[#6E6A63]">
                          <span>
                            {cakeView === 'whole' && item.wholeImage
                              ? '홀 케이크'
                              : '미니 케이크'}
                          </span>
                          {item.badge && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#A86452] font-medium">
                                {item.badge}
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="mt-2 font-display text-lg font-medium text-[#2B332C]">
                          {item.name}
                        </h3>

                        <p className="mt-2.5 text-xs md:text-sm leading-[1.7] text-[#6E6A63] flex-1">
                          {item.description}
                        </p>

                        <div className="mt-5 pt-3.5 border-t border-[#2B332C]/8 flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#2B332C] tabular-nums">
                            {cakeView === 'whole' && item.wholeImage
                              ? '예약 · 견적'
                              : item.price}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              jumpToInquiry(
                                '떡케이크 예약 (미니 · 홀)',
                                `${item.name} (${cakeView === 'whole' ? '홀 케이크' : '미니 케이크'}) 예약 문의드립니다.`
                              )
                            }
                            className="min-h-9 rounded-full border border-[#2B332C]/18 px-3.5 py-1.5 text-xs font-medium text-[#2B332C] whitespace-nowrap shrink-0 transition-colors hover:border-[#A86452] hover:bg-[#A86452] hover:text-[#F7F4EE] cursor-pointer"
                          >
                            예약 문의
                          </button>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            {/* Real Showcase & Rice Castella / Jelly / Oranda Strip */}
            <Reveal className="mt-10 md:mt-12">
              <div className="glass-panel rounded-[24px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 grid grid-rows-2 gap-1.5 bg-[#EAE3D6]">
                  <div className="min-h-[190px] overflow-hidden">
                    <SafeImage
                      src={SOROK_ASSETS.castellaBoxes}
                      alt="리본으로 포장된 소록소록 쌀찜카스테라 선물박스와 공식 명함"
                      fallbackTitle="쌀찜카스테라 선물박스"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="min-h-[190px] overflow-hidden">
                    <SafeImage
                      src={SOROK_ASSETS.showcase}
                      alt="소소젤리, 단호박·흑임자 떡케이크, 쌀찜카스테라가 진열된 소록소록 쇼케이스"
                      fallbackTitle="소록소록 쇼케이스"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#A86452]">
                      함께 즐기는 쌀 디저트
                    </p>
                    <h3 className="mt-2.5 font-display text-2xl md:text-[26px] font-medium text-[#2B332C]">
                      쌀찜카스테라 · 소소젤리 · 수제 오란다
                    </h3>
                    <div className="mt-6 divide-y divide-[#2B332C]/10 border-t border-[#2B332C]/10">
                      {RICE_DESSERT_FEATURES.map((dessert) => (
                        <div key={dessert.id} className="py-4 space-y-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="font-display text-base md:text-lg font-medium text-[#2B332C]">
                              {dessert.name}
                            </h4>
                            <span className="text-sm font-semibold text-[#A86452] tabular-nums">
                              {dessert.price}
                            </span>
                          </div>
                          <p className="text-xs md:text-sm leading-[1.72] text-[#6E6A63]">
                            {dessert.description}
                          </p>
                          <p className="text-xs text-[#2B332C]/70 pt-0.5">
                            {dessert.note}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        jumpToInquiry(
                          '쌀찜카스테라 · 오란다 · 소소젤리 문의',
                          '쌀찜카스테라, 소소젤리, 수제 오란다 구성·예약 문의드립니다.'
                        )
                      }
                      className="min-h-10 inline-flex items-center gap-2 rounded-full border border-[#2B332C]/20 px-5 py-2 text-xs font-medium text-[#2B332C] transition-colors hover:border-[#A86452] hover:bg-[#A86452] hover:text-[#F7F4EE] cursor-pointer"
                    >
                      <span>쌀 디저트 선물 문의</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Interactive Menu Sheet */}
            <Reveal className="mt-10 md:mt-12">
              <div className="glass-panel rounded-[24px] p-6 sm:p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-[#2B332C]/10">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-medium text-[#2B332C]">
                      소록소록 차림표
                    </h3>
                    <p className="mt-1 text-xs md:text-sm text-[#6E6A63]">
                      카테고리별로 준비되는 떡케이크, 쌀 디저트, 답례 구성을 확인하세요.
                    </p>
                  </div>

                  <div
                    role="tablist"
                    aria-label="메뉴 카테고리 필터"
                    className="flex flex-wrap items-center gap-1.5 rounded-full bg-[#2B332C]/6 p-1"
                  >
                    {DAILY_CATEGORIES.map((category) => {
                      const active = activeCategory === category;
                      return (
                        <button
                          key={category}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => setActiveCategory(category)}
                          className={`min-h-9 rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                            active
                              ? 'bg-[#2B332C] text-[#F7F4EE] shadow-sm'
                              : 'text-[#2B332C]/75 hover:text-[#2B332C]'
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <ul className="divide-y divide-[#2B332C]/8">
                  {filteredLineup.map((item) => (
                    <li
                      key={item.id}
                      className="py-4 md:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-sm md:text-[15px]">
                          <span className="font-medium text-[#2B332C]">
                            {item.name}
                          </span>
                          <span className="text-[#6E6A63]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-xs text-[#6E6A63]">
                            {item.category}
                          </span>
                          <span className="text-[#6E6A63]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-xs text-[#A86452]">
                            {item.sweetness}
                          </span>
                        </div>
                        <p className="text-xs md:text-sm text-[#6E6A63]">
                          {item.note}
                          {item.preOrderNote ? ` (${item.preOrderNote})` : ''}
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                        <span className="text-sm font-medium text-[#2B332C] tabular-nums">
                          {item.price}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            jumpToInquiry(
                              item.category === '백일·돌 답례'
                                ? '백일떡 · 돌 답례품 주문'
                                : item.category === '떡케이크'
                                  ? '떡케이크 예약 (미니 · 홀)'
                                  : '쌀찜카스테라 · 오란다 · 소소젤리 문의',
                              `${item.name} 예약·구매 문의드립니다.`
                            )
                          }
                          className="text-xs font-medium text-[#6E6A63] hover:text-[#A86452] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          담아 문의
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. Gift Sets & Real Storefront */}
        <section id="gift-space" className="py-20 md:py-28 lg:py-32 subtle-grain">
          <div className="mx-auto max-w-6xl px-5 md:px-8 space-y-20 md:space-y-28">
            {/* Gift Sets Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <Reveal className="lg:col-span-6 grid grid-cols-2 gap-3">
                <div className="col-span-2 aspect-[16/10] overflow-hidden rounded-[22px] bg-[#EAE3D6]">
                  <SafeImage
                    src={SOROK_ASSETS.celebrationTable}
                    alt="축생일 사랑해 글자 백설기와 수수팥떡, 오색 꽃절편으로 구성된 백일·돌 상차림 떡"
                    fallbackTitle="백일떡 · 돌 상차림"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-[20px] bg-[#EAE3D6]">
                  <SafeImage
                    src={SOROK_ASSETS.bojagiSet}
                    alt="고급 실크 보자기 포장과 축하 백설기 세트"
                    fallbackTitle="보자기 포장 선물"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-[20px] bg-[#EAE3D6]">
                  <SafeImage
                    src={SOROK_ASSETS.cakeSet3}
                    alt="단호박·흑임자·블루베리 미니 떡케이크 3종과 소록소록 리본 포장"
                    fallbackTitle="미니 떡케이크 3종"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </Reveal>

              <Reveal delayMs={100} className="lg:col-span-6 flex">
                <div className="glass-panel w-full rounded-[24px] p-7 sm:p-9 lg:p-10 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#A86452]">
                      백일떡 · 돌 답례품 · 선물세트
                    </p>
                    <h2 className="mt-3 font-display text-2xl sm:text-3xl font-medium leading-[1.35] text-[#2B332C]">
                      마음을 건네는 자리에
                      <br />
                      품격 있는 온기를 더합니다.
                    </h2>
                    <p className="mt-4 text-sm md:text-[15px] leading-[1.78] text-[#6E6A63]">
                      아이의 첫 백일과 돌을 축하하는 글자 백설기·수수팥떡·오색 꽃절편부터
                      실크 보자기 포장, 미니·홀 떡케이크 선물까지 인원과 예산에 맞춰 정성껏 준비합니다.
                    </p>

                    <div className="mt-7 divide-y divide-[#2B332C]/10 border-t border-[#2B332C]/10">
                      {GIFT_SETS.map((set) => (
                        <div key={set.id} className="py-4">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-display text-base md:text-lg font-medium text-[#2B332C]">
                              {set.name}
                            </h3>
                            <span className="text-sm font-semibold text-[#A86452]">
                              {set.price}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#2B332C]/80">
                            {set.occasion} · {set.leadTime}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#6E6A63]">
                            {set.composition}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() =>
                        jumpToInquiry(
                          '백일떡 · 돌 답례품 주문',
                          '백일떡·돌 답례품 구성 및 견적 상담 요청드립니다.'
                        )
                      }
                      className="min-h-11 inline-flex items-center gap-2 rounded-full bg-[#2B332C] px-6 py-2.5 text-sm font-medium text-[#F7F4EE] whitespace-nowrap transition-colors hover:bg-[#A86452] cursor-pointer"
                    >
                      <span>답례품·선물 견적 문의</span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* One-Day Class Showcase */}
            <Reveal>
              <div className="glass-panel rounded-[24px] p-7 sm:p-10 lg:p-12">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2B332C]/10">
                  <div className="max-w-2xl space-y-3">
                    <p className="text-xs font-medium tracking-[0.14em] text-[#A86452]">
                      원데이 클래스
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] font-medium leading-[1.32] text-[#2B332C]">
                      내 손으로 빚어 선물하는
                      <br />
                      소록소록 원데이 클래스
                    </h2>
                    <p className="text-sm md:text-[15px] leading-[1.78] text-[#6E6A63]">
                      떡케이크와 쌀 디저트를 직접 만들어 보는 소규모 원데이 클래스를 함께 진행하고 있습니다.
                      원하시는 일정과 품목에 맞춰 편하게 문의해 주세요.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      jumpToInquiry(
                        '원데이 클래스 문의',
                        '원데이 클래스 일정 및 참여 가능 품목 문의드립니다.'
                      )
                    }
                    className="min-h-11 inline-flex items-center justify-center gap-2 rounded-full bg-[#A86452] px-6 py-2.5 text-sm font-medium text-[#F7F4EE] whitespace-nowrap shrink-0 self-start lg:self-auto transition-colors hover:bg-[#2B332C] cursor-pointer"
                  >
                    <span>클래스 일정 문의</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                  {ONEDAY_CLASS_POINTS.map((point, idx) => (
                    <div key={point.title} className="space-y-2">
                      <span className="font-display text-xs font-medium text-[#A86452] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <h3 className="font-display text-base md:text-lg font-medium text-[#2B332C]">
                        {point.title}
                      </h3>
                      <p className="text-xs md:text-sm leading-[1.74] text-[#6E6A63]">
                        {point.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Real Storefront & Location Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <Reveal className="lg:col-span-6 order-2 lg:order-1 flex">
                <div className="glass-panel w-full rounded-[24px] p-7 sm:p-9 lg:p-10 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#A86452]">
                      매장 안내 · 오시는 길
                    </p>
                    <h2 className="mt-3 font-display text-2xl sm:text-3xl font-medium leading-[1.35] text-[#2B332C]">
                      따뜻한 노을이 머무는
                      <br />
                      경기도 시흥시 플랑드르 1075호
                    </h2>
                    <p className="mt-4 text-sm md:text-[15px] leading-[1.78] text-[#6E6A63]">
                      평일 오전 10시부터 저녁 7시까지 소록소록 매장에서 떡케이크와
                      쌀찜카스테라, 소소젤리, 수제 오란다를 만나보실 수 있습니다.
                      당일 준비 수량 소진 시 조기 마감되므로 예약 픽업을 권장합니다.
                    </p>

                    <dl className="mt-7 divide-y divide-[#2B332C]/10 border-t border-[#2B332C]/10 text-sm">
                      <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-xs text-[#6E6A63]">위치</dt>
                        <dd className="font-medium text-[#2B332C]">
                          {STORE_INFO.address}
                        </dd>
                      </div>
                      <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-xs text-[#6E6A63]">영업시간</dt>
                        <dd className="font-medium text-[#2B332C] tabular-nums">
                          {STORE_INFO.hours}
                        </dd>
                      </div>
                      <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-xs text-[#6E6A63]">휴무 안내</dt>
                        <dd className="text-[#2B332C]/85">{STORE_INFO.closed}</dd>
                      </div>
                      <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-xs text-[#6E6A63]">문의 · 인스타그램</dt>
                        <dd className="font-medium text-[#2B332C] tabular-nums">
                          {STORE_INFO.phone} · {STORE_INFO.instagram}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#6E6A63]">
                      {STORE_INFO.parking}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        jumpToInquiry(
                          '매장 픽업 및 기타 문의',
                          '매장 방문 및 픽업 예약 문의드립니다.'
                        )
                      }
                      className="text-sm font-medium text-[#A86452] border-b border-[#A86452]/50 pb-0.5 hover:text-[#2B332C] hover:border-[#2B332C] transition-colors cursor-pointer"
                    >
                      방문·픽업 문의
                    </button>
                  </div>
                </div>
              </Reveal>

              <Reveal delayMs={100} className="lg:col-span-6 order-1 lg:order-2 flex">
                <div className="w-full overflow-hidden rounded-[24px] bg-[#EAE3D6] min-h-[300px] lg:min-h-full">
                  <SafeImage
                    src={SOROK_ASSETS.storefront}
                    alt="노을 진 하늘 아래 경기도 시흥시 플랑드르 1075호 소록소록 매장 외관"
                    fallbackTitle="시흥시 플랑드르 1075호"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 5. Trust, Storage Guide & Reviews */}
        <section
          id="trust"
          className="py-20 md:py-28 lg:py-32 border-y border-[#2B332C]/8 bg-[#F2EDE4]/55"
        >
          <div className="mx-auto max-w-6xl px-5 md:px-8 space-y-16 md:space-y-20">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#A86452]">
                보관 안내와 제조 원칙
              </p>
              <h2 className="mt-3 font-display text-3xl md:text-[38px] font-medium leading-[1.32] tracking-[-0.015em] text-[#2B332C]">
                가장 맛있게 드시는 순간까지
                <br />
                세심하게 안내합니다.
              </h2>
            </Reveal>

            {/* 4-Column Metric Strip */}
            <Reveal>
              <div className="glass-panel rounded-[24px] p-7 sm:p-9 lg:p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
                {TRUST_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="space-y-2 lg:border-r lg:last:border-r-0 border-[#2B332C]/10 lg:pr-6 lg:last:pr-0"
                  >
                    <p className="font-display text-3xl md:text-[34px] font-medium text-[#2B332C] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="text-sm font-medium text-[#A86452]">
                      {metric.label}
                    </p>
                    <p className="text-xs leading-relaxed text-[#6E6A63]">
                      {metric.context}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Storage Guide (from real business card) + Real Process Photo */}
            <Reveal>
              <div className="glass-panel rounded-[24px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 bg-[#EAE3D6] min-h-[260px]">
                  <SafeImage
                    src={SOROK_ASSETS.businessCard}
                    alt="소록소록 공식 명함과 떡케이크 실온·냉동 보관 안내 카드"
                    fallbackTitle="소록소록 보관 안내"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="lg:col-span-7 p-7 sm:p-9 lg:p-10">
                  <p className="text-xs font-medium tracking-[0.14em] text-[#A86452]">
                    떡케이크 보관 · 섭취 안내
                  </p>
                  <h3 className="mt-2.5 font-display text-xl md:text-2xl font-medium text-[#2B332C]">
                    부드러운 식감을 지키는 방법
                  </h3>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#2B332C]/10">
                    {STORAGE_TIPS.map((tip) => (
                      <div key={tip.title} className="space-y-1.5">
                        <h4 className="text-sm font-semibold text-[#2B332C]">
                          {tip.title}
                        </h4>
                        <p className="text-xs md:text-sm leading-[1.7] text-[#6E6A63]">
                          {tip.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Small authentic handmade gallery row */}
            <Reveal>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <figure className="overflow-hidden rounded-[20px] bg-[#EAE3D6]">
                  <div className="aspect-[4/3] overflow-hidden">
                    <SafeImage
                      src={SOROK_ASSETS.redBeanPot}
                      alt="직접 팥을 삶는 소록소록 수제 준비 과정"
                      fallbackTitle="직접 삶는 통팥"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs text-[#6E6A63] bg-[#FFFDF9]/75">
                    직접 삶아 고소함을 살리는 통팥 준비
                  </figcaption>
                </figure>
                <figure className="overflow-hidden rounded-[20px] bg-[#EAE3D6]">
                  <div className="aspect-[4/3] overflow-hidden">
                    <SafeImage
                      src={SOROK_ASSETS.susuPatteok}
                      alt="아몬드 고명을 올린 소록소록 수수팥떡"
                      fallbackTitle="수제 수수팥떡"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs text-[#6E6A63] bg-[#FFFDF9]/75">
                    백일·돌 상차림에 올리는 수수팥떡
                  </figcaption>
                </figure>
                <figure className="overflow-hidden rounded-[20px] bg-[#EAE3D6]">
                  <div className="aspect-[4/3] overflow-hidden">
                    <SafeImage
                      src={SOROK_ASSETS.flowerJeolpyeon}
                      alt="자연색으로 빚은 소록소록 오색 꽃절편"
                      fallbackTitle="오색 꽃절편"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs text-[#6E6A63] bg-[#FFFDF9]/75">
                    은은한 색감으로 빚은 오색 꽃절편
                  </figcaption>
                </figure>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. Inquiry CTA & Form */}
        <InquirySection prefillType={prefillType} prefillNote={prefillNote} />
      </main>

      {/* Footer with Full Official Logo */}
      <footer className="border-t border-[#2B332C]/10 bg-[#EFE9DF]">
        <div className="mx-auto max-w-6xl px-5 md:px-8 py-14 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-4 space-y-4">
              <a
                href="#top"
                aria-label="소록소록 상단으로 이동"
                className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86452] rounded-lg"
              >
                <img
                  src={SOROK_ASSETS.logo}
                  alt="소록소록 공식 로고 — Rice Cake Dessert Cafe"
                  className="h-32 w-32 object-contain logo-ink-blend -ml-2"
                />
              </a>
              <p className="text-xs leading-relaxed text-[#6E6A63] max-w-xs">
                {STORE_INFO.tagline},
                <br />
                소량씩 정성껏 쪄내는 떡케이크와 답례 선물.
              </p>
            </div>

            <div className="md:col-span-5 space-y-3 text-sm text-[#2B332C]/85">
              <p className="text-xs font-medium tracking-[0.1em] text-[#A86452] mb-3">
                매장 안내
              </p>
              <p>{STORE_INFO.address}</p>
              <p className="tabular-nums">
                전화 {STORE_INFO.phone}
              </p>
              <p className="tabular-nums">{STORE_INFO.hours}</p>
              <p className="text-xs text-[#6E6A63]">{STORE_INFO.closed}</p>
            </div>

            <div className="md:col-span-3 space-y-3 text-sm">
              <p className="text-xs font-medium tracking-[0.1em] text-[#A86452] mb-3">
                바로가기
              </p>
              <ul className="space-y-2.5 text-[#2B332C]/80">
                <li>
                  <a href="#philosophy" className="hover:text-[#A86452] transition-colors">
                    브랜드 철학
                  </a>
                </li>
                <li>
                  <a href="#menu" className="hover:text-[#A86452] transition-colors">
                    떡케이크 · 쌀 디저트
                  </a>
                </li>
                <li>
                  <a href="#gift-space" className="hover:text-[#A86452] transition-colors">
                    백일떡 · 돌 답례품
                  </a>
                </li>
                <li>
                  <a href="#trust" className="hover:text-[#A86452] transition-colors">
                    보관 안내
                  </a>
                </li>
                <li>
                  <a href="#inquiry" className="hover:text-[#A86452] transition-colors">
                    주문 · 예약 문의
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#2B332C]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6E6A63]">
            <p>© 2026 소록소록. All rights reserved.</p>
            <p>Instagram {STORE_INFO.instagram}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
