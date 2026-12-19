import {ArrowUpRight, ExternalLink} from 'lucide-react';
import {BUSINESS_INFO} from '../data/siteData';
import {Reveal} from './Reveal';

export function TestimonialsSection() {
  return (
    <section className="border-y border-[#111613]/10 bg-white py-20 text-[#111613] sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#3f6a0b]">Customer Feedback</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#111613]">
                Real Words From Real Neighbors.
              </h2>
            </div>

            <div className="lg:col-span-7 lg:pl-10">
              <p className="text-lg font-medium leading-relaxed text-[#2d3530] sm:text-xl">
                Verified customer reviews will be published here once shared and confirmed. We keep
                this space honest — no invented names, star ratings, or sample quotes.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#09120e] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0f2c21] whitespace-nowrap"
                >
                  <span>Request a Free Quote</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#111613]/20 px-6 py-3 text-sm font-semibold text-[#111613] transition-colors hover:border-[#09120e] hover:bg-[#f6f4ee] whitespace-nowrap"
                >
                  <span>Visit Facebook</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
