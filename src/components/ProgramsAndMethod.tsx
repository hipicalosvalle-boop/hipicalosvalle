import { ArrowRight } from 'lucide-react';
import { SCHOOL_PHOTOS, TEACHING_PILLARS, type ServiceFormOption } from '../data/schoolData';
import { EquestrianImage } from './EquestrianImage';
import { useReveal } from '../hooks/useReveal';

interface ProgramsAndMethodProps {
  onSelectService: (service: ServiceFormOption) => void;
}

export function ProgramsAndMethod({ onSelectService }: ProgramsAndMethodProps) {
  const { ref: splitRef, isVisible: splitVisible } = useReveal<HTMLDivElement>();
  const { ref: methodRef, isVisible: methodVisible } = useReveal<HTMLDivElement>();

  return (
    <>
      {/* D. CLASES PARA NIÑOS Y ADULTOS */}
      <section className="border-t border-[#C49A45]/20 bg-white py-20 lg:py-28">
        <div
          ref={splitRef}
          className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 ${
            splitVisible ? 'is-visible' : ''
          }`}
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C49A45] uppercase">
              Clases por edad
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold text-[#202020]">
              Para los más pequeños <span className="italic text-[#760F20]">y también para adultos</span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            {/* Kids */}
            <article className="group flex flex-col overflow-hidden rounded-sm border border-[#C49A45]/25 bg-[#FFF4E7]">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F4E8D9]">
                <EquestrianImage
                  src={SCHOOL_PHOTOS.kidsInitiation}
                  alt="Niña aprendiendo a montar en poni con casco y chaleco de seguridad"
                  className="h-full w-full object-cover object-[center_20%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <h3 className="font-serif text-3xl font-semibold text-[#760F20]">
                    Para los más pequeños
                  </h3>
                  <div aria-hidden="true" className="mt-3 h-[1.5px] w-12 bg-[#C49A45]" />
                  <p className="mt-4 text-[15px] leading-relaxed text-[#524A46]">
                    Iniciación, aprendizaje, confianza y primeros contactos con los caballos en un
                    ambiente cercano, tranquilo y adaptado a su edad.
                  </p>
                </div>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onSelectService('Clases para niños')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[#760F20] px-6 py-3 text-sm font-medium text-[#FFF4E7] transition-colors duration-200 hover:bg-[#590A17] whitespace-nowrap"
                  >
                    Consultar clases infantiles
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            {/* Adults */}
            <article className="group flex flex-col overflow-hidden rounded-sm border border-[#C49A45]/25 bg-[#FFF4E7]">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F4E8D9]">
                <EquestrianImage
                  src={SCHOOL_PHOTOS.showJumping}
                  alt="Jinete adulto practicando salto de obstáculos en pista exterior"
                  className="h-full w-full object-cover object-[center_22%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <h3 className="font-serif text-3xl font-semibold text-[#760F20]">
                    Para adultos
                  </h3>
                  <div aria-hidden="true" className="mt-3 h-[1.5px] w-12 bg-[#C49A45]" />
                  <p className="mt-4 text-[15px] leading-relaxed text-[#524A46]">
                    Clases adaptadas al nivel y objetivos de cada persona: desde empezar desde cero
                    con tranquilidad hasta perfeccionar doma clásica o salto.
                  </p>
                </div>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onSelectService('Clases para adultos')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[#760F20] px-6 py-3 text-sm font-medium text-[#FFF4E7] transition-colors duration-200 hover:bg-[#590A17] whitespace-nowrap"
                  >
                    Consultar clases para adultos
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* E. NUESTRA FORMA DE ENSEÑAR */}
      <section className="bg-[#760F20] py-20 text-[#FFF4E7] lg:py-24">
        <div
          ref={methodRef}
          className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 ${
            methodVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#D9B76C] uppercase">
              Nuestra forma de enseñar
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold text-white">
              Un aprendizaje cercano, adaptado a cada alumno
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-y-10 border-t border-[#C49A45]/40 pt-10 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-x-8">
            {TEACHING_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="flex flex-col lg:border-r lg:border-[#C49A45]/25 lg:pr-8 lg:last:border-r-0 lg:last:pr-0"
              >
                <span className="font-serif text-3xl font-medium text-[#D9B76C] tabular-nums">
                  {pillar.number}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#FFF4E7]/85">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
