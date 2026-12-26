import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'businesses', label: 'Businesses' },
  { id: 'vision', label: 'Vision' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#081629]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-6 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="inline-flex items-center gap-3 text-white font-display font-bold text-[17px] tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#74beff] rounded"
          aria-label="Trivanta Global home"
        >
          <BrandMark className="w-8 h-8 shrink-0" />
          <span>Trivanta Global</span>
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#d4dfec]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-white transition-colors duration-150 after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-[#74beff] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-150 after:origin-left focus-visible:outline-2 focus-visible:outline-[#74beff] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#1d63d0] hover:bg-[#1651b0] text-white text-[13px] font-semibold tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#74beff]"
          >
            <span>Let’s Connect</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/20 text-white hover:border-[#74beff] hover:text-[#74beff] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#74beff]"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#061120] border-t border-white/10 px-5 py-5"
        >
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="py-3.5 text-[15px] font-medium text-[#e2eaf4] hover:text-[#74beff] transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#1d63d0] hover:bg-[#1651b0] text-white text-[14px] font-semibold transition-colors duration-150"
          >
            <span>Let’s Connect</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
