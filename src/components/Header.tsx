import { useEffect, useState } from 'react';
import { SOROK_ASSETS } from '../data/sorokData';
import { CloseIcon, MenuIcon } from './Icons';

const NAV_LINKS = [
  { href: '#philosophy', label: '브랜드 철학' },
  { href: '#menu', label: '시그니처' },
  { href: '#gift-space', label: '선물·클래스' },
  { href: '#trust', label: '보관 안내' },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#F7F4EE]/86 backdrop-blur-xl border-b border-[#2B332C]/10 shadow-[0_8px_30px_-18px_rgba(43,51,44,0.2)]'
          : 'bg-[#F7F4EE]/68 backdrop-blur-md border-b border-[#2B332C]/6'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-[72px] max-w-6xl items-center justify-between gap-8 px-5 md:px-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#top"
          onClick={handleLinkClick}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86452]/50 rounded-lg"
          aria-label="소록소록 홈으로 이동"
        >
          <img
            src={SOROK_ASSETS.logoEmblem}
            alt=""
            className="h-9 w-9 object-contain logo-ink-blend shrink-0 pointer-events-none"
          />
          <span className="font-display text-lg font-semibold tracking-[0.04em] text-[#2B332C] whitespace-nowrap shrink-0">
            소록소록
          </span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#2B332C]/80"
          aria-label="주요 메뉴"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#A86452] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#A86452] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86452]/50 rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#inquiry"
            onClick={handleLinkClick}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#2B332C] px-5 py-2.5 text-xs md:text-sm font-medium text-[#F7F4EE] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#A86452] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86452]"
          >
            주문·예약 문의
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full text-[#2B332C] hover:bg-[#2B332C]/6 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86452]"
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? (
              <CloseIcon className="w-5 h-5" />
            ) : (
              <MenuIcon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down glass nav */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="모바일 메뉴"
          className="md:hidden border-t border-[#2B332C]/8 bg-[#F7F4EE]/95 backdrop-blur-xl px-5 pb-6 pt-3"
        >
          <ul className="flex flex-col divide-y divide-[#2B332C]/8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex items-center justify-between py-3.5 text-base font-medium text-[#2B332C] hover:text-[#A86452] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#inquiry"
            onClick={handleLinkClick}
            className="mt-4 flex min-h-11 w-full items-center justify-center rounded-full bg-[#A86452] px-6 py-3 text-sm font-medium text-[#F7F4EE] transition-colors hover:bg-[#2B332C]"
          >
            주문·예약 문의하기
          </a>
        </nav>
      )}
    </header>
  );
}
