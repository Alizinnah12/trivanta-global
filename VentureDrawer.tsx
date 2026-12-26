import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import type { ContactTopic, VentureDetail } from '../data/portfolio';

interface VentureDrawerProps {
  venture: VentureDetail | null;
  onClose: () => void;
  onEnquire: (topic: ContactTopic) => void;
}

export function VentureDrawer({ venture, onClose, onEnquire }: VentureDrawerProps) {
  useEffect(() => {
    if (!venture) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [venture, onClose]);

  if (!venture) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="venture-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close venture details"
        className="overlay-enter fixed inset-0 bg-[#061120]/55 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Panel */}
      <div className="drawer-enter relative z-10 w-full max-w-[460px] h-full bg-white shadow-2xl flex flex-col justify-between overflow-y-auto">
        <div>
          <div className="px-6 sm:px-8 py-6 border-b border-[#e2e9f2] flex items-center justify-between gap-4">
            <p className="text-[13px] font-medium text-[#52647c]">
              <span>{venture.division}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{venture.statusLabel}</span>
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#52647c] hover:text-[#0f1f35] hover:bg-[#f4f7fb] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1d63d0] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="px-6 sm:px-8 py-8">
            <h2
              id="venture-drawer-title"
              className="font-display font-bold text-[28px] leading-[1.16] tracking-[-0.025em] text-[#0f1f35]"
            >
              {venture.name}
            </h2>
            <p className="mt-2 text-[14px] font-medium text-[#1d63d0]">{venture.regionOrScope}</p>

            <p className="mt-6 text-[15px] leading-[1.75] text-[#52647c]">{venture.summary}</p>

            <div className="mt-8 pt-6 border-t border-[#e2e9f2]">
              <h3 className="text-[13px] font-semibold text-[#0f1f35] mb-4">Key focus</h3>
              <ul className="space-y-3.5">
                {venture.focusPoints.map((point, index) => (
                  <li key={point} className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#52647c]">
                    <span className="text-[12px] font-semibold text-[#1d63d0] tabular-nums mt-0.5 shrink-0">
                      0{index + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="px-6 sm:px-8 py-6 border-t border-[#e2e9f2] bg-[#f4f7fb] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onEnquire(venture.enquiryTopic)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#1d63d0] hover:bg-[#1651b0] text-white text-[14px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1d63d0] cursor-pointer"
          >
            <span>Enquire about this venture</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-2 text-[14px] font-medium text-[#52647c] hover:text-[#0f1f35] transition-colors duration-150 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
