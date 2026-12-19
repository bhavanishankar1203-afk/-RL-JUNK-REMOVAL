import {Handshake, Layers, MapPin, ShieldCheck} from 'lucide-react';
import {VALUE_PILLARS, type ValuePillar} from '../data/siteData';
import {Reveal} from './Reveal';

function renderIcon(key: ValuePillar['iconKey']) {
  const props = {className: 'h-5 w-5 text-[#b5f23a]', strokeWidth: 1.75, 'aria-hidden': true as const};
  switch (key) {
    case 'map-pin':
      return <MapPin {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'handshake':
      return <Handshake {...props} />;
  }
}

export function WhyChooseUs() {
  return (
    <section className="bg-[#0f2c21] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium text-[#d4f58f]">Why Choose Us</p>
              <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.8rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
                Good Work. Honest Effort.
                <br />
                Respect for Your Property.
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-white/75 lg:col-span-4 lg:text-right">
              A straightforward, hardworking approach to everyday property projects — treating your
              home and jobsite with care.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-x-8">
          {VALUE_PILLARS.map((pillar, index) => (
            <Reveal key={pillar.id} delayMs={index * 70}>
              <div className="flex h-full flex-col border-t border-white/22 pt-7">
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-bold tracking-[-0.04em] text-white/25 tabular-nums">
                    0{index + 1}
                  </span>
                  {renderIcon(pillar.iconKey)}
                </div>
                <h3 className="mt-8 font-display text-xl font-bold tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/78">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
