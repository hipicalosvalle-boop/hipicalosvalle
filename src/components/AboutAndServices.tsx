import { ArrowRight, Check, FileText } from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  BRAND_ASSETS,
  SCHOOL_PHOTOS,
  SCHOOL_SERVICES,
  type ServiceFormOption,
} from '../data/schoolData';
import { EquestrianImage } from './EquestrianImage';
import { useReveal } from '../hooks/useReveal';

interface AboutAndServicesProps {
  onSelectService: (service: ServiceFormOption) => void;
  onOpenBrochure: () => void;
}

export function AboutAndServices({ onSelectService, onOpenBrochure }: AboutAndServicesProps) {
  const { ref: aboutRef, isVisible: aboutVisible } = useReveal<HTMLDivElement>();
  const { ref: servicesRef, isVisible: servicesVisible } = useReveal<HTMLDivElement>();

  return (
    <>
      {/* B. SOBRE NOSOTROS */}
      <section id="nosotros" className="bg-white py-20 lg:py-28">
        <div
          ref={aboutRef}
          className={`reveal-section mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 ${
            aboutVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C49A45] uppercase">
              Sobre nosotros
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold text-[#202020]">
              Enseñanza ecuestre cuidada, <span className="italic text-[#760F20]">paso a paso</span>
            </h2>
            <div aria-hidden="true" className="mt-5 h-[1.5px] w-16 bg-[#C49A45]" />

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#524A46] sm:text-base">
              Escuela de Equitación Los Valle es un espacio dedicado a la enseñanza y el disfrute
              de la equitación en Brunete (Madrid). Aquí el aprendizaje se construye desde el
              respeto al caballo, la tranquilidad y una atención cercana adaptada a cada persona.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#524A46] sm:text-base">
              Tanto si buscas el primer contacto ecuestre para tus hijos como si eres adulto y
              deseas iniciarte o progresar en pista y en el campo, adaptamos las clases a tu nivel
              y ritmo.
            </p>

            <ul className="mt-8 space-y-3 border-t border-[#C49A45]/25 pt-7">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-[#202020]">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#760F20]"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-sm bg-[#F9EFE2]">
              <EquestrianImage
                src={SCHOOL_PHOTOS.careGrooming}
                alt="Alumna cuidando y cepillando a un caballo tordo rodado en el patio de las cuadras"
                className="h-full w-full object-cover object-[center_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* C. NUESTROS SERVICIOS (estrictamente los 7 del folleto oficial) */}
      <section id="servicios" className="border-t border-[#C49A45]/20 bg-[#FFF4E7] py-20 lg:py-28">
        <div
          ref={servicesRef}
          className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 ${
            servicesVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col justify-between gap-6 border-b border-[#C49A45]/30 pb-10 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#C49A45] uppercase">
                Nuestros servicios
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold text-[#202020]">
                Actividades y clases <span className="italic text-[#760F20]">a todos los niveles</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#524A46] sm:text-[15px]">
              Todas las disciplinas y propuestas recogidas en nuestro folleto oficial, pensadas
              para disfrutar y avanzar con seguridad junto a los caballos.
            </p>
          </div>

          {/* Asymmetric Editorial Grid for all 7 Official Services */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {SCHOOL_SERVICES.map((service) => {
              if (service.variant === 'editorial') {
                return (
                  <article
                    key={service.id}
                    className="flex flex-col justify-between rounded-sm bg-[#760F20] p-8 text-[#FFF4E7] transition-transform duration-200 hover:-translate-y-0.5 lg:p-9"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-[#C49A45]/40 pb-4">
                        <span className="font-serif text-lg font-medium text-[#D9B76C] tabular-nums">
                          {service.number}.
                        </span>
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF4E7] p-2">
                          <img
                            src={BRAND_ASSETS.logoCircular}
                            alt="Escuela de Equitación Los Valle"
                            className="h-full w-full object-contain mix-blend-multiply"
                          />
                        </span>
                      </div>

                      <h3 className="mt-7 font-serif text-3xl leading-tight font-semibold text-white">
                        {service.title}
                      </h3>
                      <p className="mt-4 text-[15px] leading-relaxed text-[#FFF4E7]/88">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#C49A45]/35 pt-5">
                      <button
                        type="button"
                        onClick={() => onSelectService(service.formOption)}
                        className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#D9B76C] transition-colors hover:text-white whitespace-nowrap"
                      >
                        Solicitar información
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={onOpenBrochure}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#FFF4E7]/85 underline decoration-[#C49A45]/60 underline-offset-4 transition-colors hover:text-white whitespace-nowrap"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        Folleto
                      </button>
                    </div>
                  </article>
                );
              }

              const isWide = service.variant === 'featured';

              return (
                <article
                  key={service.id}
                  className={`group flex flex-col overflow-hidden rounded-sm border border-[#C49A45]/25 bg-white transition-all duration-200 hover:border-[#C49A45]/60 hover:shadow-[0_12px_30px_rgba(32,32,32,0.06)] ${
                    isWide ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-[#F4E8D9] ${
                      isWide ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    {service.image && (
                      <EquestrianImage
                        src={service.image}
                        alt={service.imageAlt || service.title}
                        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                          service.imagePosition || 'object-center'
                        }`}
                      />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <span className="font-serif text-base font-medium text-[#C49A45] tabular-nums">
                        {service.number}.
                      </span>
                      <h3 className="mt-1.5 font-serif text-2xl leading-snug font-semibold text-[#202020]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[#524A46]">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#C49A45]/20">
                      <button
                        type="button"
                        onClick={() => onSelectService(service.formOption)}
                        className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#760F20] transition-colors duration-200 hover:text-[#202020] whitespace-nowrap"
                      >
                        Solicitar información
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
