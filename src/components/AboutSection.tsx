import {ArrowUpRight} from 'lucide-react';
import {ABOUT_MEDIA, BUSINESS_INFO, HERO_MEDIA} from '../data/siteData';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-[#f6f4ee] py-20 text-[#111613] sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial overlapping dual-photo composition */}
          <Reveal className="lg:col-span-6">
            <div className="relative pb-10 pr-0 sm:pb-14 sm:pr-12">
              <div className="overflow-hidden rounded-2xl bg-[#0f2c21]">
                <div className="aspect-[4/3] w-full sm:aspect-[5/4]">
                  <SafeImage
                    src={ABOUT_MEDIA.image}
                    alt={ABOUT_MEDIA.alt}
                    fallbackTitle="RL Junk Removal"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border-4 border-[#f6f4ee] bg-[#09120e] shadow-[0_24px_50px_rgba(9,18,14,0.2)] sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[48%]">
                <div className="aspect-[16/10] w-full">
                  <SafeImage
                    src={HERO_MEDIA.image}
                    alt={HERO_MEDIA.alt}
                    fallbackTitle="RL Junk Removal"
                    className="h-full w-full object-cover object-[58%_58%]"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Editorial copy side */}
          <Reveal delayMs={80} className="lg:col-span-6">
            <p className="text-sm font-medium text-[#3f6a0b]">About Us</p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.5rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#111613]">
              Local Service.
              <br />
              Personal Attention.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#3e4640] sm:text-lg">
              At RL Junk Removal, we&rsquo;re a small local business based in Maryville, Tennessee.
              We take pride in our work and in treating every customer&rsquo;s property with care.
              Whether you need help clearing unwanted items, cleaning up a jobsite, moving, or
              improving your outdoor space, we&rsquo;re here to help.
            </p>

            <dl className="mt-9 grid grid-cols-1 gap-6 border-y border-[#111613]/14 py-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-[#5c655f]">Facebook Identity</dt>
                <dd className="mt-1 font-display text-lg font-bold tracking-tight text-[#111613]">
                  {BUSINESS_INFO.alternateName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#5c655f]">Home Base</dt>
                <dd className="mt-1 font-display text-lg font-bold tracking-tight text-[#111613]">
                  {BUSINESS_INFO.location}
                </dd>
              </div>
            </dl>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#09120e] px-7 py-3.5 text-sm font-bold text-white transition-all duration-150 hover:bg-[#0f2c21] hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>Get to Know Us</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-display text-base font-bold text-[#111613] underline decoration-[#b5f23a] decoration-[3px] underline-offset-4 transition-colors hover:text-[#3f6a0b] tabular-nums whitespace-nowrap"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
