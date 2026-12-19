import {ArrowDownRight, ArrowUpRight} from 'lucide-react';
import {BUSINESS_INFO, HERO_MEDIA} from '../data/siteData';
import {SafeImage} from './SafeImage';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex w-full flex-col justify-end overflow-hidden bg-[#09120e] pt-16 lg:min-h-[100svh] lg:pt-24"
    >
      {/* Mobile & tablet: unobstructed landscape hero showcase frame; Desktop (lg+): full-bleed edge-to-edge backdrop */}
      <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto">
        <SafeImage
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          loading="eager"
          fallbackTitle="RL Junk Removal"
          className="h-full w-full object-cover object-[56%_58%] lg:object-[55%_55%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#09120e] via-transparent to-[#09120e]/25 lg:via-[#09120e]/45 lg:to-[#09120e]/30"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-r lg:from-[#09120e]/75 lg:via-[#09120e]/20 lg:to-transparent"
        />
      </div>

      {/* Bottom-anchored editorial poster composition */}
      <div className="relative z-10 mx-auto -mt-8 w-full max-w-[1380px] px-5 pb-12 sm:-mt-12 sm:px-8 lg:mt-0 lg:pb-14">
        <div className="grid grid-cols-1 items-end gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Giant sculptural display headline */}
          <div className="lg:col-span-7">
            <p className="mb-3.5 text-xs font-medium tracking-[0.06em] text-[#d4f58f] sm:mb-4 sm:text-sm">
              Maryville, Tennessee <span aria-hidden="true" className="mx-2 text-white/40">|</span> Local Property Services
            </p>
            <h1 className="font-display text-[clamp(2.4rem,6.4vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-white lg:leading-[0.96]">
              Your Property.
              <br />
              Our Priority.
              <br />
              <span className="text-[#b5f23a]">Consider It Done.</span>
            </h1>
          </div>

          {/* Sleek frosted obsidian conversion block on the right */}
          <div className="rounded-2xl border border-white/15 bg-[#09120e]/72 p-6 backdrop-blur-md sm:p-8 lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-white/88 sm:text-base">
              From junk removal and jobsite cleanup to moving assistance and landscaping, we&rsquo;re
              here to make your next project easier.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#b5f23a] px-6 py-3.5 text-sm font-bold tracking-[-0.01em] text-[#09120e] transition-all duration-150 hover:bg-[#c5f75b] hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>Get a Free Quote</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/12 whitespace-nowrap"
              >
                <span>Explore Services</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/12 pt-4 text-xs text-white/70">
              <span>Direct Line</span>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-display text-sm font-bold text-white transition-colors hover:text-[#b5f23a] tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Architectural full-width trust bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-white/18 pt-5 text-xs font-medium tracking-[0.04em] text-white/80 sm:text-[13px]">
          <span>Local Business</span>
          <span aria-hidden="true" className="hidden text-white/30 sm:inline">/</span>
          <span>Customer-First Service</span>
          <span aria-hidden="true" className="hidden text-white/30 sm:inline">/</span>
          <span>Multiple Property Services</span>
          <span aria-hidden="true" className="hidden text-white/30 lg:inline">/</span>
          <span className="hidden lg:inline text-[#d4f58f]">Maryville, TN</span>
        </div>
      </div>
    </section>
  );
}
