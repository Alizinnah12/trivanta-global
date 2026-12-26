import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'businesses', label: 'Businesses' },
  { id: 'vision', label: 'Future Ventures' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#061120] text-[#b9c8da]">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-3 text-white font-display font-bold text-[17px] tracking-tight focus-visible:outline-2 focus-visible:outline-[#74beff] rounded"
            >
              <BrandMark className="w-8 h-8 shrink-0" />
              <span>Trivanta Global</span>
            </a>
            <p className="mt-3 text-[13px] text-[#96a9bf]">
              Building Businesses. Connecting Markets. Creating Opportunities.
            </p>
            <a
              href="mailto:vantezasupport@gmail.com"
              className="mt-2 inline-block text-[13px] text-[#c7d5e6] hover:text-[#74beff] transition-colors duration-150"
            >
              vantezasupport@gmail.com
            </a>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-[13px]">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="text-[#c7d5e6] hover:text-[#74beff] transition-colors duration-150 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#8ba0b8]">
          <span>© {currentYear} Trivanta Global. All rights reserved.</span>
          <span>Parent company vision · A diversified business group</span>
        </div>
      </div>
    </footer>
  );
}
