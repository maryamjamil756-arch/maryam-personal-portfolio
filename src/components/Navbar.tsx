import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export type PortfolioPage =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'journey'
  | 'ask-ai'
  | 'contact';

interface NavbarProps {
  activePage: PortfolioPage;
  onNavigate: (page: PortfolioPage) => void;
}

const NAV_ITEMS: { id: PortfolioPage; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'ask-ai', label: 'Ask AI' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function handleSelect(page: PortfolioPage) {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 rounded-full border border-[#713B4B]/20 bg-[#FFFBF8]/95 px-4 py-2 shadow-sm backdrop-blur-sm sm:px-6">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="cursor-pointer font-display text-lg font-semibold tracking-tight text-[#2B141C] transition-colors hover:text-[#713B4B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#713B4B]"
        >
          {portfolioData.brandTitle}
        </button>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#713B4B] ${
                  isActive
                    ? 'bg-[#713B4B] text-[#F7EEE5]'
                    : 'text-[#6B4752] hover:bg-[#DDAEAD]/35 hover:text-[#2B141C]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('contact')}
            aria-current={activePage === 'contact' ? 'page' : undefined}
            className={`inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#713B4B] ${
              activePage === 'contact'
                ? 'bg-[#DDAEAD] text-[#2B141C]'
                : 'bg-[#713B4B] text-[#F7EEE5] hover:bg-[#A65F70]'
            }`}
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#713B4B]/20 bg-[#F7EEE5] text-[#2B141C] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="mx-auto mt-2 max-w-5xl rounded-2xl border border-[#713B4B]/20 bg-[#FFFBF8] p-3 shadow-md md:hidden"
        >
          <ul className="space-y-1">
            <li>
              <button
                type="button"
                onClick={() => handleSelect('home')}
                className={`flex min-h-[44px] w-full items-center rounded-xl px-4 text-left text-sm font-semibold ${
                  activePage === 'home'
                    ? 'bg-[#713B4B] text-[#F7EEE5]'
                    : 'text-[#2B141C] hover:bg-[#DDAEAD]/30'
                }`}
              >
                Home
              </button>
            </li>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-[44px] w-full items-center rounded-xl px-4 text-left text-sm font-semibold ${
                    activePage === item.id
                      ? 'bg-[#713B4B] text-[#F7EEE5]'
                      : 'text-[#2B141C] hover:bg-[#DDAEAD]/30'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
