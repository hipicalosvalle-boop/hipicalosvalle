import { ArrowDownRight, ArrowRight, FileText } from 'lucide-react';
import { BRAND_ASSETS, SCHOOL_PHOTOS } from '../data/schoolData';
import { EquestrianImage } from './EquestrianImage';
import { useReveal } from '../hooks/useReveal';

interface HeroAndIntroProps {
  onReserveClick: () => void;
  onOpenBrochure: () => void;
}

export function HeroAndIntro({ onReserveClick, onOpenBrochure }: HeroAndIntroProps) {
  const { ref: introRef, isVisible: introVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="inicio" className="w-full">
      {/* Full-bleed Hero Banner */}
      <div className="relative min-h-[540px] w-full overflow-hidden bg-[#201614] sm:min-h-[600px] lg:min-h-[78vh] lg:max-h-[820px]">
        <EquestrianImage
          src={SCHOOL_PHOTOS.hero}
          alt="Jinete montando a caballo al atardecer en la pista de arena de Escuela de Equitación Los Valle en Brunete"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-[68%_center]"
        />

        {/* Measured Scrim for WCAG AA Contrast without obscuring the horse on the right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1A0D0A]/85 via-[#1A0D0A]/55 to-[#1A0D0A]/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1A0D0A]/75 to-transparent"
        />

        <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-between px-4 py-12 sm:min-h-[600px] sm:px-6 sm:py-16 lg:min-h-[78vh] lg:max-h-[820px] lg:px-10 lg:py-20">
          <div className="my-auto max-w-2xl pt-4">
            <p className="mb-4 text-sm font-medium tracking-[0.14em] text-[#D9B76C] uppercase">
              Brunete · Madrid
            </p>
            <h1 className="font-serif text-[clamp(2.65rem,5.2vw,4.5rem)] leading-[1.06] font-semibold tracking-tight text-white">
              Descubre tu pasión por la equitación
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FFF4E7]/92 sm:text-lg">
              Aprende, disfruta y crece junto a los caballos. Clases para todas las edades y niveles.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={onReserveClick}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#760F20] px-7 py-3.5 text-sm font-semibold text-[#FFF4E7] transition-colors duration-200 hover:bg-[#590A17] whitespace-nowrap"
              >
                Reserva tu primera clase
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#servicios"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#FFF4E7]/65 bg-[#1A0D0A]/25 px-7 py-3.5 text-sm font-medium text-[#FFF4E7] backdrop-blur-xs transition-colors duration-200 hover:border-[#D9B76C] hover:bg-[#1A0D0A]/45 whitespace-nowrap"
              >
                Descubre nuestros servicios
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quiet factual anchor bar */}
          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#FFF4E7]/20 pt-5 text-xs font-medium tracking-wide text-[#FFF4E7]/85 sm:text-sm">
            <span>Clases adaptadas a todos los niveles</span>
            <span aria-hidden="true" className="text-[#D9B76C]">
              ·
            </span>
            <span>Niños y adultos</span>
            <span aria-hidden="true" className="text-[#D9B76C]">
              ·
            </span>
            <span>Grupos de 3-4 personas</span>
          </div>
        </div>
      </div>

      {/* Brief Presentation Strip directly under the Hero */}
      <div className="border-b border-[#C49A45]/25 bg-[#FFF4E7]">
        <div
          ref={introRef}
          className={`reveal-section mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-12 lg:gap-12 lg:px-10 lg:py-16 ${
            introVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex justify-center md:col-span-3 md:justify-start">
            <img
              src={BRAND_ASSETS.logoCircular}
              alt="Sello oficial de Escuela de Equitación Los Valle"
              className="h-32 w-auto object-contain mix-blend-multiply sm:h-36 lg:h-40"
            />
          </div>

          <div className="text-center md:col-span-6 md:text-left">
            <p className="font-serif text-2xl leading-snug font-semibold text-[#760F20] sm:text-[1.75rem]">
              Un espacio cercano y familiar para vivir el caballo en plena naturaleza.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[#524A46]">
              En Escuela de Equitación Los Valle, en Brunete (Madrid), acompañamos a cada alumno
              desde sus primeros pasos hasta la práctica de doma clásica, salto y paseos por el
              campo, siempre en grupos reducidos y con trato cercano.
            </p>
          </div>

          <div className="flex justify-center md:col-span-3 md:justify-end">
            <button
              type="button"
              onClick={onOpenBrochure}
              className="inline-flex cursor-pointer items-center gap-2 border-b border-[#760F20] pb-1.5 text-sm font-semibold text-[#760F20] transition-colors duration-200 hover:border-[#C49A45] hover:text-[#202020] whitespace-nowrap"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Ver folleto oficial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
