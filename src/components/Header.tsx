import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, NAV_LINKS } from '../data/schoolData';

interface HeaderProps {
  onReserveClick: () => void;
}

export function Header({ onReserveClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleReserve = () => {
    setMenuOpen(false);
    onReserveClick();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#C49A45]/25 shadow-[0_2px_16px_rgba(32,32,32,0.06)]'
          : 'bg-white/98 border-b border-[#C49A45]/20'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-20 lg:px-10">
        {/* Zone 1: Official Horizontal Brand Logo (preserved exact aspect ratio) */}
        <a
          href="#inicio"
          aria-label="Escuela de Equitación Los Valle - Inicio"
          className="flex shrink-0 items-center focus-visible:rounded-sm"
        >
          <img
            src={BRAND_ASSETS.logoHorizontal}
            alt="Escuela de Equitación Los Valle"
            className="h-11 w-auto object-contain mix-blend-multiply sm:h-12 lg:h-13"
          />
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[#202020]/85 transition-colors duration-200 hover:text-[#760F20] whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#C49A45] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={handleReserve}
            className="hidden cursor-pointer rounded-sm bg-[#760F20] px-5 py-2.5 text-sm font-medium text-[#FFF4E7] transition-colors duration-200 hover:bg-[#590A17] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Reserva tu clase
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[#C49A45]/35 text-[#202020] transition-colors hover:bg-[#FFF4E7] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="border-t border-[#C49A45]/25 bg-[#FFF4E7] lg:hidden">
          <nav
            aria-label="Menú móvil"
            className="mx-auto flex max-w-7xl flex-col px-4 py-5 sm:px-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#C49A45]/20 py-3.5 text-base font-medium text-[#202020] transition-colors hover:text-[#760F20]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleReserve}
              className="mt-5 w-full cursor-pointer rounded-sm bg-[#760F20] px-5 py-3 text-center text-sm font-medium text-[#FFF4E7] transition-colors hover:bg-[#590A17]"
            >
              Reserva tu primera clase
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
