import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onScrollToTop: () => void;
}

export function Navbar({ onNavigate, onScrollToTop }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateActive = () => {
      setScrolled(window.scrollY > 40);

      // Keep nav clean when viewing the Hero at top of page
      if (window.scrollY < window.innerHeight * 0.45) {
        setActiveId('');
        return;
      }

      const midY = window.innerHeight * 0.42;
      let current = '';
      for (const item of PORTFOLIO_DATA.nav) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midY && rect.bottom >= 80) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (id === 'contact') {
      onNavigate('contact');
      return;
    }
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#05050A]/80 backdrop-blur-xl border-b border-white/10 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Left Pixel Brand */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onScrollToTop();
          }}
          className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#00F0FF] focus-visible:outline-offset-4"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/20 bg-white/5 font-pixel text-sm font-bold text-white transition-colors group-hover:border-[#00F0FF] group-hover:text-[#00F0FF]">
            A
          </span>
          <span className="font-pixel-micro text-xs tracking-[0.22em] text-white/90">
            {PORTFOLIO_DATA.brand.name}
          </span>
        </a>

        {/* Centered Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 lg:gap-11">
          {PORTFOLIO_DATA.nav.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`group relative cursor-pointer font-pixel-micro text-[11px] tracking-[0.2em] transition-colors focus-visible:outline-2 focus-visible:outline-[#00F0FF] focus-visible:outline-offset-4 ${
                  isActive ? 'text-[#00F0FF]' : 'text-[#A2A7BF] hover:text-white'
                }`}
              >
                <span className="mr-1.5 text-[9px] text-white/35 group-hover:text-[#FF2EF5] transition-colors">
                  {item.code}
                </span>
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1.5 left-0 h-[2px] bg-gradient-to-r from-[#00F0FF] to-[#FF2EF5] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right Availability Pill */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="cursor-pointer inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 sm:px-3.5 font-mono-tech text-[10px] sm:text-[11px] text-[#E5E8F2] transition-all hover:border-[#00F0FF]/60 hover:bg-[#00F0FF]/10 focus-visible:outline-2 focus-visible:outline-[#00F0FF]"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F0FF]" />
            </span>
            <span>{PORTFOLIO_DATA.brand.availability}</span>
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden cursor-pointer rounded-lg border border-white/15 bg-white/5 p-2 text-white hover:border-[#00F0FF] focus-visible:outline-2 focus-visible:outline-[#00F0FF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-white/10 bg-[#05050A]/95 backdrop-blur-2xl px-6 pb-6 pt-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {PORTFOLIO_DATA.nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="flex items-center justify-between border-b border-white/10 pb-3 text-left font-pixel-micro text-sm tracking-[0.18em] text-white/90 hover:text-[#00F0FF]"
              >
                <span>{item.label}</span>
                <span className="text-xs text-[#FF2EF5]">{item.code}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
