import {ExternalLink} from 'lucide-react';
import {BUSINESS_INFO, NAV_LINKS, SERVICES} from '../data/siteData';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Footer({onSelectService}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#09120e] text-white">
      <div className="mx-auto max-w-[1380px] px-5 pt-20 pb-12 sm:px-8 sm:pt-24">
        {/* Bold architectural footer banner */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-14 lg:flex-row lg:items-end">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <a
              href="#home"
              className="inline-flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-xl transition-transform hover:scale-[1.03] sm:h-24 sm:w-24"
            >
              <img
                src={BUSINESS_INFO.logoUrl}
                alt="RL Junk Removal logo"
                className="h-full w-full object-contain"
              />
            </a>
            <div>
              <p className="font-display text-[clamp(2.1rem,4.8vw,4.2rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-white">
                RL <span className="text-[#b5f23a]">Junk Removal</span>
              </p>
              <p className="mt-2.5 text-sm text-white/60">
                {BUSINESS_INFO.alternateName} <span aria-hidden="true" className="mx-2 text-white/25">·</span> {BUSINESS_INFO.location}
              </p>
            </div>
          </div>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-bold tracking-[-0.03em] text-white transition-colors hover:text-[#b5f23a] tabular-nums whitespace-nowrap"
          >
            {BUSINESS_INFO.phoneDisplay}
          </a>
        </div>

        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              A locally operated property services business in Maryville, Tennessee focused on hard
              work, customer satisfaction, and respecting every property.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.06em] text-white/45">Navigate</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-[#b5f23a]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.06em] text-white/45">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="text-left transition-colors hover:text-[#b5f23a] cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.06em] text-white/45">Connect</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="transition-colors hover:text-[#b5f23a] break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#b5f23a]"
                >
                  <span>Facebook</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="text-white/55">{BUSINESS_INFO.location}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>&copy; {currentYear} RL Junk Removal. All rights reserved.</p>
          <p>Maryville, Tennessee</p>
        </div>
      </div>
    </footer>
  );
}
