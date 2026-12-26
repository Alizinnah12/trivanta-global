import { ArrowUpRight } from 'lucide-react';
import {
  ALL_FILTER_TABS,
  FUTURE_VENTURE_DETAIL,
  PORTFOLIO_DIVISIONS,
  type PortfolioCategory,
  type VentureDetail,
} from '../data/portfolio';

interface PortfolioSectionProps {
  activeFilter: PortfolioCategory;
  onFilterChange: (filter: PortfolioCategory) => void;
  onSelectVenture: (venture: VentureDetail) => void;
}

export function PortfolioSection({
  activeFilter,
  onFilterChange,
  onSelectVenture,
}: PortfolioSectionProps) {
  const visibleDivisions =
    activeFilter === 'all'
      ? PORTFOLIO_DIVISIONS
      : PORTFOLIO_DIVISIONS.filter((division) => division.id === activeFilter);

  const showFutureCard = activeFilter === 'future';

  return (
    <section id="businesses" className="bg-[#f4f7fb] py-20 sm:py-24 border-b border-[#e2e9f2]">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-6">
        {/* Header row + interactive segmented filter control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-[600px]">
            <p className="text-[13px] font-semibold text-[#1d63d0] mb-3">Our portfolio</p>
            <h2 className="font-display font-bold text-[clamp(1.85rem,3.4vw,2.65rem)] leading-[1.14] tracking-[-0.03em] text-[#0f1f35] text-balance">
              Businesses under Trivanta Global
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#52647c]">
              Distinct brands. Clear focus. A shared vision for sustainable growth.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter portfolio by division"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#e6edf6] self-start lg:self-auto"
          >
            {ALL_FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(tab.id)}
                  className={`px-3.5 py-2 rounded-md text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1d63d0] cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#0f1f35] shadow-xs'
                      : 'text-[#52647c] hover:text-[#0f1f35]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio divisions grid */}
        {showFutureCard ? (
          <div className="rounded-xl bg-white border border-[#e2e9f2] p-8 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-[660px]">
                <p className="text-[13px] font-medium text-[#52647c]">
                  <span className="font-semibold text-[#1d63d0] tabular-nums">03</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>Strategic Exploration</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>In development</span>
                </p>
                <h3 className="mt-3 font-display font-bold text-[26px] tracking-[-0.025em] text-[#0f1f35]">
                  {FUTURE_VENTURE_DETAIL.name}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#52647c]">
                  {FUTURE_VENTURE_DETAIL.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectVenture(FUTURE_VENTURE_DETAIL)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-[#cdd8e6] hover:border-[#1d63d0] text-[#0f1f35] hover:text-[#1d63d0] text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1d63d0] cursor-pointer"
              >
                <span>View overview</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div
            className={`grid grid-cols-1 gap-6 ${
              visibleDivisions.length > 1 ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-[780px]'
            }`}
          >
            {visibleDivisions.map((division) => (
              <article
                key={division.id}
                className="rounded-xl bg-white border border-[#e2e9f2] p-7 sm:p-9 flex flex-col justify-between"
              >
                <div>
                  {/* Quiet unboxed metadata header — zero static pills */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#52647c]">
                    <span>
                      <span className="font-semibold text-[#1d63d0] tabular-nums">
                        {division.index}
                      </span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{division.statusLabel}</span>
                    </span>
                    <span>{division.summaryRegion}</span>
                  </div>

                  <h3 className="mt-4 font-display font-bold text-[24px] tracking-[-0.025em] text-[#0f1f35]">
                    {division.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#52647c]">
                    {division.description}
                  </p>
                </div>

                {/* Hairline-separated venture list — no nested bordered boxes */}
                <div className="mt-8 pt-2 border-t border-[#e2e9f2] divide-y divide-[#e2e9f2]">
                  {division.ventures.map((venture) => (
                    <button
                      key={venture.id}
                      type="button"
                      onClick={() => onSelectVenture(venture)}
                      className="group w-full py-4 flex items-center justify-between gap-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1d63d0] rounded cursor-pointer"
                    >
                      <div className="min-w-0">
                        <span className="block font-display font-bold text-[16px] text-[#0f1f35] group-hover:text-[#1d63d0] transition-colors duration-150 truncate">
                          {venture.name}
                        </span>
                        <span className="block mt-0.5 text-[13px] text-[#52647c] truncate">
                          {venture.regionOrScope}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#52647c] group-hover:text-[#1d63d0] whitespace-nowrap shrink-0 transition-colors duration-150">
                        <span>Details</span>
                        <ArrowUpRight
                          className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
