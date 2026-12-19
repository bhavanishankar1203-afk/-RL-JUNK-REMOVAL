import {useEffect, useState} from 'react';
import {Menu, Phone, X} from 'lucide-react';
import {BUSINESS_INFO, NAV_LINKS} from '../data/siteData';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#09120e]/92 backdrop-blur-lg border-b border-white/12'
          : 'bg-gradient-to-b from-[#09120e]/70 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-5 sm:px-8 lg:h-20">
        {/* Zone 1: Uploaded logo mark + single-line brand wordmark */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center gap-3 font-display text-lg font-extrabold tracking-[-0.03em] text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 sm:text-xl"
        >
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-0.5 shadow-sm lg:h-11 lg:w-11">
            <img
              src={BUSINESS_INFO.logoUrl}
              alt="RL Junk Removal logo"
              className="h-full w-full object-contain"
            />
          </span>
          <span>
            RL <span className="text-[#b5f23a]">Junk Removal</span>
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[13px] font-medium tracking-[0.02em] text-white/85 transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#b5f23a] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="hidden items-center gap-2 rounded-full bg-[#b5f23a] px-5 py-2.5 text-[13px] font-bold tracking-[-0.01em] text-[#09120e] transition-all duration-150 hover:bg-[#c5f75b] hover:scale-[1.02] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <a
            href={BUSINESS_INFO.phoneHref}
            aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#b5f23a] text-[#09120e] transition-colors hover:bg-[#c5f75b] sm:hidden"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/10 bg-[#09120e] px-5 pb-7 pt-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-display py-4 text-2xl font-bold tracking-tight text-white/90 transition-colors hover:text-[#b5f23a]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex items-center justify-center gap-2 rounded-full bg-[#b5f23a] px-6 py-3.5 text-sm font-bold text-[#09120e]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
