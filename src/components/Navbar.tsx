import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = portfolioData.navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 flex justify-center pointer-events-none">
      <div className="flex items-center justify-between sm:justify-center gap-5 sm:gap-7 rounded-full border border-white/15 bg-[#101014]/90 backdrop-blur-md px-3 py-1.5 sm:px-4 sm:py-2 shadow-2xl pointer-events-auto">
        {/* Round accent logo mark with N */}
        <a
          href="#home"
          aria-label="Nashib P — Home"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E8391D] font-display text-base leading-none text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-105"
        >
          {portfolioData.brand.initial}
        </a>

        {/* Compact Single-Line Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden sm:flex items-center gap-5">
          {portfolioData.navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-0.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#F4F4F5]'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-[#E8391D]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile brand text + menu toggle */}
        <span className="sm:hidden font-mono-label text-[11px] uppercase tracking-widest text-[#F4F4F5] whitespace-nowrap">
          {portfolioData.brand.name}
        </span>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex sm:hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F4F4F5] hover:border-[#E8391D]"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile Navigation"
          className="sm:hidden fixed top-16 left-4 right-4 rounded-xl border border-white/15 bg-[#101014]/95 backdrop-blur-md p-2.5 pointer-events-auto shadow-2xl"
        >
          <ul className="flex flex-col gap-1">
            {portfolioData.navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-4 font-mono-label text-xs uppercase tracking-widest transition-colors ${
                      isActive
                        ? 'bg-[#E8391D]/15 text-[#E8391D]'
                        : 'text-[#F4F4F5] hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="text-[10px]">ACTIVE</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
