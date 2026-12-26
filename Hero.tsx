import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_INDEX_ITEMS, type PortfolioCategory } from '../data/portfolio';

interface HeroProps {
  onSelectPortfolio: (category: PortfolioCategory, targetSection: 'businesses' | 'vision') => void;
  onNavigate: (sectionId: string) => void;
}

export function Hero({ onSelectPortfolio, onNavigate }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden hero-backdrop text-white py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural hairline lattice */}
      <div className="absolute inset-0 hairline-grid opacity-55 pointer-events-none" aria-hidden="true" />

      {/* Geometric triad rings motif */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -right-40 -top-40 w-[560px] h-[560px] pointer-events-none opacity-45"
        aria-hidden="true"
      >
        <circle cx="300" cy="300" r="145" stroke="rgba(116,190,255,0.22)" strokeWidth="1" />
        <circle cx="300" cy="300" r="215" stroke="rgba(116,190,255,0.14)" strokeWidth="1" />
        <circle cx="300" cy="300" r="285" stroke="rgba(116,190,255,0.08)" strokeWidth="1" />
        <line x1="300" y1="0" x2="300" y2="600" stroke="rgba(116,190,255,0.08)" strokeWidth="1" />
        <line x1="0" y1="300" x2="600" y2="300" stroke="rgba(116,190,255,0.08)" strokeWidth="1" />
      </svg>

      <div className="relative max-w-[1160px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Primary editorial proposition */}
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#8fc9ff] tracking-[0.02em] mb-5">
              A diversified business group · Global vision
            </p>

            <h1 className="font-display font-extrabold text-[clamp(2.35rem,4.6vw,3.9rem)] leading-[1.06] tracking-[-0.035em] text-white text-balance">
              Building Businesses.{' '}
              <span className="text-[#74beff]">Creating Possibilities.</span>
            </h1>

            <p className="mt-6 max-w-[58ch] text-[16px] sm:text-[17px] leading-[1.7] text-[#c7d5e6]">
              Trivanta Global brings together ambitious brands and business ventures across
              e-commerce and technology—creating opportunities through innovation, collaboration
              and a long-term vision.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('businesses')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#1d63d0] hover:bg-[#1651b0] text-white text-[14px] font-semibold tracking-[0.01em] whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#74beff] cursor-pointer"
              >
                <span>Explore Our Businesses</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-md border border-white/25 hover:border-[#74beff] text-[#eaf1f9] hover:text-white text-[14px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#74beff] cursor-pointer"
              >
                Discover Trivanta
              </button>
            </div>
          </div>

          {/* Interactive Portfolio Index */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-white/15 bg-[#0b1f38]/75 backdrop-blur-sm p-6 sm:p-7">
              <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-white/12">
                <div>
                  <p className="text-[12px] font-medium text-[#9fb7d3]">Business portfolio</p>
                  <h2 className="mt-1 font-display font-bold text-[22px] tracking-[-0.02em] text-white">
                    A group built to grow.
                  </h2>
                </div>
                <span className="text-[12px] font-medium text-[#9fb7d3] tabular-nums whitespace-nowrap">
                  03 pillars
                </span>
              </div>

              <div className="divide-y divide-white/10 mt-1">
                {PORTFOLIO_INDEX_ITEMS.map((item) => (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => onSelectPortfolio(item.category, item.targetSection)}
                    className="group w-full py-4 flex items-center justify-between gap-4 text-left transition-colors duration-150 hover:text-[#74beff] focus-visible:outline-2 focus-visible:outline-[#74beff] rounded cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="text-[13px] font-semibold text-[#74beff] tabular-nums shrink-0">
                        {item.index}
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[15px] font-semibold text-white group-hover:text-[#74beff] transition-colors duration-150 truncate">
                          {item.label}
                        </span>
                        <span className="block text-[13px] text-[#9fb7d3] truncate">
                          {item.descriptor}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#8ea7c4] group-hover:text-[#74beff] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150 shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>

              <div className="mt-3 pt-4 border-t border-white/12 flex items-center justify-between text-[12px] text-[#9fb7d3]">
                <span>Parent company vision</span>
                <span>Independent brands</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
