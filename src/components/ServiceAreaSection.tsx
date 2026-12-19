import {ExternalLink, MapPin} from 'lucide-react';
import {BUSINESS_INFO, CONFIRMED_SERVICE_AREAS} from '../data/siteData';
import {Reveal} from './Reveal';

export function ServiceAreaSection() {
  return (
    <section className="bg-[#09120e] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-medium text-[#b5f23a]">Service Area</p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,3.8vw,3.3rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
              Proud to Serve
              <br />
              Maryville, TN.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/75">
              Locally rooted in Maryville, Tennessee. Reach out directly to confirm scheduling and
              availability for your property — additional confirmed areas can be listed here as
              they are added.
            </p>

            <div className="mt-8 border-t border-white/14 pt-6">
              <p className="text-xs font-medium tracking-[0.05em] text-white/50">
                Confirmed Base Location
              </p>
              <ul className="mt-3 space-y-2">
                {CONFIRMED_SERVICE_AREAS.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2.5 font-display text-xl font-bold text-white"
                  >
                    <MapPin className="h-5 w-5 text-[#b5f23a] shrink-0" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#b5f23a] hover:bg-white/10 whitespace-nowrap"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Clean architectural topographic locator SVG (no invented radius) */}
          <Reveal delayMs={90} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#0b1511]">
              <svg
                viewBox="0 0 800 480"
                role="img"
                aria-label="Architectural map locating Maryville, Tennessee"
                className="block h-auto w-full"
              >
                <defs>
                  <pattern
                    id="map-grid-v2"
                    width="44"
                    height="44"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 44 0 L 0 0 0 44"
                      fill="none"
                      stroke="rgba(255,255,255,0.045)"
                      strokeWidth="1"
                    />
                  </pattern>
                  <radialGradient id="maryville-glow-v2" cx="50%" cy="52%" r="40%">
                    <stop offset="0%" stopColor="rgba(181,242,58,0.24)" />
                    <stop offset="55%" stopColor="rgba(22,64,48,0.22)" />
                    <stop offset="100%" stopColor="rgba(11,21,17,0)" />
                  </radialGradient>
                </defs>

                <rect width="800" height="480" fill="#0d1813" />
                <rect width="800" height="480" fill="url(#map-grid-v2)" />
                <rect width="800" height="480" fill="url(#maryville-glow-v2)" />

                <g fill="none" stroke="rgba(181,242,58,0.13)" strokeWidth="1.2">
                  <path d="M -20 400 Q 170 340 340 375 T 690 325 T 830 355" />
                  <path d="M -20 432 Q 210 375 375 405 T 730 365 T 830 392" />
                  <path d="M 435 500 Q 535 320 675 260 T 840 140" />
                  <path d="M 505 500 Q 595 355 725 295 T 840 198" />
                </g>

                <g fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M 105 470 C 215 355, 315 300, 400 250 S 600 120, 725 18" />
                  <path d="M 35 220 C 175 232, 310 245, 400 250 S 640 272, 785 305" />
                </g>

                <g transform="translate(400, 250)">
                  <circle r="44" fill="rgba(181,242,58,0.08)" stroke="rgba(181,242,58,0.45)" strokeWidth="1" />
                  <circle r="15" fill="rgba(181,242,58,0.22)" />
                  <circle r="6" fill="#b5f23a" stroke="#09120e" strokeWidth="2" />
                </g>

                <g transform="translate(400, 162)" textAnchor="middle">
                  <text
                    fill="#ffffff"
                    fontFamily="Bricolage Grotesque, system-ui, sans-serif"
                    fontSize="28"
                    fontWeight="800"
                    letterSpacing="-0.03em"
                  >
                    Maryville, TN
                  </text>
                  <text
                    y="21"
                    fill="rgba(212,245,143,0.9)"
                    fontFamily="DM Sans, system-ui, sans-serif"
                    fontSize="11.5"
                    fontWeight="600"
                    letterSpacing="0.08em"
                  >
                    BLOUNT COUNTY · EAST TENNESSEE
                  </text>
                </g>

                <g transform="translate(734, 62)" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2">
                  <circle r="18" stroke="rgba(255,255,255,0.16)" />
                  <line x1="0" y1="-11" x2="0" y2="11" />
                  <polygon points="0,-13 -3.5,-4 3.5,-4" fill="#b5f23a" stroke="none" />
                  <text
                    y="-22"
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.6)"
                    stroke="none"
                    fontFamily="DM Sans, system-ui, sans-serif"
                    fontSize="10"
                    fontWeight="600"
                  >
                    N
                  </text>
                </g>
              </svg>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
