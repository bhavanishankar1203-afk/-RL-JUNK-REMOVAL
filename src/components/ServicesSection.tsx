import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {SERVICES} from '../data/siteData';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex] ?? SERVICES[0];

  return (
    <section id="services" className="scroll-mt-20 bg-[#f6f4ee] py-20 text-[#111613] sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end lg:pb-16">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#3f6a0b]">What We Do</p>
              <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.9rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#111613]">
                Big Jobs. Small Jobs.
                <br />
                We&rsquo;ve Got You Covered.
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed text-[#4b544e] lg:text-right">
              Practical property services, delivered with care and attention to detail. Hover or
              select any service to preview.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Interactive editorial hairline index (NO generic card boxes!) */}
          <div className="border-t border-[#111613]/15 lg:col-span-7">
            {SERVICES.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`border-b border-[#111613]/15 transition-colors duration-200 ${
                    isActive ? 'bg-[#0f2c21] text-white -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-7 rounded-xl border-b-transparent' : 'px-1'
                  }`}
                >
                  <div className="flex flex-col gap-4 py-6 sm:py-7">
                    <div className="flex items-start justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        onFocus={() => setActiveIndex(index)}
                        aria-expanded={isActive}
                        className="group flex flex-1 items-baseline gap-4 text-left cursor-pointer sm:gap-6"
                      >
                        <span
                          className={`font-display text-sm font-semibold tabular-nums transition-colors ${
                            isActive ? 'text-[#b5f23a]' : 'text-[#4b544e]'
                          }`}
                        >
                          {service.number}
                        </span>
                        <span className="font-display text-[clamp(1.6rem,2.6vw,2.35rem)] font-bold tracking-[-0.025em] leading-tight">
                          {service.title}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectService(service.title)}
                        aria-label={`${service.ctaLabel} for ${service.title}`}
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer ${
                          isActive
                            ? 'border-[#b5f23a] bg-[#b5f23a] text-[#09120e] hover:bg-[#c5f75b]'
                            : 'border-[#111613]/20 text-[#111613] hover:border-[#0f2c21] hover:bg-[#0f2c21] hover:text-white'
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div
                      className={`pl-0 sm:pl-11 ${
                        isActive ? 'block' : 'hidden sm:block'
                      }`}
                    >
                      <p
                        className={`max-w-xl text-[15px] leading-relaxed ${
                          isActive ? 'text-white/82' : 'text-[#4b544e]'
                        }`}
                      >
                        {service.description}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => onSelectService(service.title)}
                          className={`inline-flex items-center gap-1.5 text-sm font-bold tracking-[-0.01em] transition-colors cursor-pointer ${
                            isActive
                              ? 'text-[#b5f23a] hover:text-white'
                              : 'text-[#0f2c21] hover:text-[#3f6a0b]'
                          }`}
                        >
                          <span>{service.ctaLabel}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      {/* Inline photo preview for mobile/tablet */}
                      {isActive && (
                        <div className="mt-5 overflow-hidden rounded-lg lg:hidden">
                          <div className="aspect-[16/10] w-full bg-[#164030]">
                            <SafeImage
                              src={service.image}
                              alt={service.imageAlt}
                              fallbackTitle={service.title}
                              className="service-image-fade h-full w-full object-cover"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky cinematic desktop image preview frame */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="sticky top-28 overflow-hidden rounded-2xl bg-[#0f2c21]">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <SafeImage
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  fallbackTitle={activeService.title}
                  loading="eager"
                  className="service-image-fade h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#09120e]/85 via-[#09120e]/15 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <p className="text-xs font-medium tracking-[0.06em] text-[#d4f58f]">
                    {activeService.number} <span aria-hidden="true" className="mx-1.5 text-white/35">/</span> Maryville, TN
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight">
                    {activeService.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => onSelectService(activeService.title)}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#b5f23a] px-5 py-2.5 text-xs font-bold text-[#09120e] transition-colors hover:bg-[#c5f75b] cursor-pointer"
                  >
                    <span>{activeService.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
