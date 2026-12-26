import { ArrowUpRight } from 'lucide-react';
import {
  CORE_VALUES,
  FUTURE_VENTURE_DETAIL,
  type VentureDetail,
} from '../data/portfolio';

interface VisionValuesSectionProps {
  onSelectVenture: (venture: VentureDetail) => void;
  onStartPartnership: () => void;
}

export function VisionValuesSection({
  onSelectVenture,
  onStartPartnership,
}: VisionValuesSectionProps) {
  return (
    <>
      {/* Future Ventures */}
      <section id="vision" className="bg-white py-20 sm:py-24 border-b border-[#e2e9f2]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6">
          <div className="max-w-[620px] mb-10">
            <p className="text-[13px] font-semibold text-[#1d63d0] mb-3">Looking ahead</p>
            <h2 className="font-display font-bold text-[clamp(1.85rem,3.4vw,2.65rem)] leading-[1.14] tracking-[-0.03em] text-[#0f1f35] text-balance">
              Future ventures, built on opportunity.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#52647c]">
              Our portfolio is designed to evolve as new ideas, markets and partnerships emerge.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl future-backdrop text-white p-8 sm:p-12">
            {/* Subtle geometric vector arc */}
            <svg
              viewBox="0 0 360 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute right-0 bottom-0 w-[300px] sm:w-[360px] h-auto pointer-events-none opacity-45"
              aria-hidden="true"
            >
              <circle cx="310" cy="210" r="110" stroke="rgba(116,190,255,0.28)" strokeWidth="1" />
              <circle cx="310" cy="210" r="165" stroke="rgba(116,190,255,0.16)" strokeWidth="1" />
              <circle cx="310" cy="210" r="220" stroke="rgba(116,190,255,0.1)" strokeWidth="1" />
            </svg>

            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-[640px]">
                <p className="text-[13px] font-medium text-[#8fc9ff]">
                  03 · Horizon initiatives · Open to collaboration
                </p>
                <h3 className="mt-3 font-display font-bold text-[28px] sm:text-[32px] leading-[1.18] tracking-[-0.025em] text-white">
                  Future Ventures
                </h3>
                <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#c7d5e6]">
                  Exploring new businesses and strategic opportunities across emerging sectors. New
                  ventures will be introduced as they are developed and ready to serve their
                  markets.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onStartPartnership}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#1d63d0] hover:bg-[#1651b0] text-white text-[14px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#74beff] cursor-pointer"
                >
                  <span>Discuss a venture</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectVenture(FUTURE_VENTURE_DETAIL)}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-white/25 hover:border-[#74beff] text-[#eaf1f9] hover:text-white text-[14px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#74beff] cursor-pointer"
                >
                  Learn more
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guiding Approach / Core Values */}
      <section className="bg-[#f4f7fb] py-20 sm:py-24 border-b border-[#e2e9f2]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6">
          <div className="max-w-[600px] mb-12">
            <p className="text-[13px] font-semibold text-[#1d63d0] mb-3">What guides us</p>
            <h2 className="font-display font-bold text-[clamp(1.85rem,3.4vw,2.65rem)] leading-[1.14] tracking-[-0.03em] text-[#0f1f35] text-balance">
              Our approach to business
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#52647c]">
              Principles that shape how we build, collaborate and move forward.
            </p>
          </div>

          {/* Open typographic columns separated by top hairlines instead of boxed icon cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {CORE_VALUES.map((value) => (
              <div
                key={value.title}
                className="pt-6 border-t border-[#cfdbe9]"
              >
                <span className="text-[13px] font-semibold text-[#1d63d0] tabular-nums">
                  {value.index}
                </span>
                <h3 className="mt-4 font-display font-bold text-[21px] tracking-[-0.02em] text-[#0f1f35]">
                  {value.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#52647c]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
