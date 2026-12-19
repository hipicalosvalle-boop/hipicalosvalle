import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Instagram, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  SCHOOL_CONTACT,
  type GalleryCategory,
  type GalleryItem,
} from '../data/schoolData';
import { EquestrianImage } from './EquestrianImage';
import { useReveal } from '../hooks/useReveal';

const FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'clases', label: 'Clases' },
  { id: 'disciplinas', label: 'Doma y salto' },
  { id: 'entorno', label: 'Paseos y entorno' },
];

interface GallerySectionProps {
  externalLightboxItem?: GalleryItem | null;
  onClearExternalLightbox?: () => void;
}

export function GallerySection({
  externalLightboxItem,
  onClearExternalLightbox,
}: GallerySectionProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('todas');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeFilter === 'todas'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!externalLightboxItem) return;
    const idx = GALLERY_ITEMS.findIndex((item) => item.id === externalLightboxItem.id);
    setActiveFilter('todas');
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
    onClearExternalLightbox?.();
  }, [externalLightboxItem, onClearExternalLightbox]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  const handleFilterChange = (category: GalleryCategory) => {
    setActiveFilter(category);
    setLightboxIndex(null);
  };

  return (
    <section id="galeria" className="bg-white py-20 lg:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-6 border-b border-[#C49A45]/25 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C49A45] uppercase">
              Galería
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold text-[#202020]">
              Momentos junto a los caballos
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar fotografías de la galería"
            className="flex flex-wrap items-center gap-1 rounded-sm bg-[#FFF4E7] p-1 border border-[#C49A45]/25"
          >
            {FILTERS.map((filter) => {
              const selected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleFilterChange(filter.id)}
                  className={`cursor-pointer rounded-xs px-3.5 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap sm:text-sm ${
                    selected
                      ? 'bg-[#760F20] text-[#FFF4E7]'
                      : 'text-[#524A46] hover:text-[#202020]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Responsive Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:gap-6">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative cursor-pointer overflow-hidden rounded-sm bg-[#F4E8D9] text-left focus-visible:ring-2 focus-visible:ring-[#C49A45] ${
                activeFilter === 'todas' && item.spanClass ? item.spanClass : ''
              } ${
                activeFilter === 'todas' && item.spanClass
                  ? 'aspect-[16/10] md:aspect-[16/9]'
                  : 'aspect-[4/3]'
              }`}
            >
              <EquestrianImage
                src={item.src}
                alt={item.alt}
                className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                  item.objectPosition || 'object-center'
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1A0D0A]/75 via-[#1A0D0A]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-serif text-xl font-semibold text-white">{item.caption}</p>
                <p className="mt-0.5 text-xs text-[#FFF4E7]/85 sm:text-sm">{item.subtitle}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Honest Instagram Invitation Strip (no fake feed) */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-sm border border-[#C49A45]/30 bg-[#FFF4E7] p-7 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#760F20] text-[#FFF4E7]">
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#202020]">
                Síguenos en Instagram
              </h3>
              <p className="mt-1 text-sm text-[#524A46]">
                Descubre el día a día de nuestras clases, caballos y actividades en{' '}
                <strong className="font-semibold text-[#760F20]">
                  {SCHOOL_CONTACT.instagramHandle}
                </strong>
                .
              </p>
            </div>
          </div>

          <a
            href={SCHOOL_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-[#760F20] px-5 py-2.5 text-sm font-semibold text-[#760F20] transition-colors duration-200 hover:bg-[#760F20] hover:text-[#FFF4E7] whitespace-nowrap"
          >
            Ver perfil
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140B09]/92 p-4 backdrop-blur-xs sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Cerrar imagen ampliada"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[#FFF4E7]/25 bg-[#140B09]/60 text-[#FFF4E7] transition-colors hover:border-[#D9B76C] hover:text-[#D9B76C]"
          >
            <X className="h-5 w-5" />
          </button>

          {visibleItems.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Imagen anterior"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + visibleItems.length) % visibleItems.length);
                }}
                className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm border border-[#FFF4E7]/25 bg-[#140B09]/60 text-[#FFF4E7] transition-colors hover:border-[#D9B76C] hover:text-[#D9B76C] sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Imagen siguiente"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
                }}
                className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm border border-[#FFF4E7]/25 bg-[#140B09]/60 text-[#FFF4E7] transition-colors hover:border-[#D9B76C] hover:text-[#D9B76C] sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="flex max-h-[90vh] max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="max-h-[75vh] w-auto rounded-xs object-contain"
            />
            <div className="mt-4 text-center">
              <p className="font-serif text-2xl font-semibold text-white">{activeItem.caption}</p>
              <p className="mt-1 text-sm text-[#FFF4E7]/80">
                {activeItem.subtitle}
                <span aria-hidden="true" className="mx-2 text-[#D9B76C]">
                  ·
                </span>
                <span className="tabular-nums">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
