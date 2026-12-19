import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import {
  BRAND_ASSETS,
  NAV_LINKS,
  SCHOOL_CONTACT,
  type LegalDocKey,
} from '../data/schoolData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onOpenLegal: (doc: LegalDocKey) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#3B0710] text-[#FFF4E7]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
          {/* Brand Column with Official Horizontal Logo on clean cream medallion */}
          <div className="md:col-span-5">
            <a
              href="#inicio"
              aria-label="Volver al inicio - Escuela de Equitación Los Valle"
              className="inline-block rounded-sm bg-[#FFF4E7] px-4 py-2.5"
            >
              <img
                src={BRAND_ASSETS.logoHorizontal}
                alt="Escuela de Equitación Los Valle"
                className="h-11 w-auto object-contain mix-blend-multiply"
              />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FFF4E7]/80">
              Escuela de Equitación Los Valle. Clases para niños y adultos adaptadas a todos los
              niveles en Brunete, Madrid.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-xl font-semibold text-[#D9B76C]">Secciones</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#FFF4E7]/85 transition-colors hover:text-[#D9B76C]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-xl font-semibold text-[#D9B76C]">Contacto</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FFF4E7]/85">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D9B76C]" aria-hidden="true" />
                <a
                  href={SCHOOL_CONTACT.phoneHref}
                  className="tabular-nums transition-colors hover:text-white"
                >
                  {SCHOOL_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#D9B76C]" />
                <a
                  href={SCHOOL_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D9B76C]" aria-hidden="true" />
                <a
                  href={SCHOOL_CONTACT.emailHref}
                  className="break-all transition-colors hover:text-white"
                >
                  {SCHOOL_CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#D9B76C]" aria-hidden="true" />
                <a
                  href={SCHOOL_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {SCHOOL_CONTACT.instagramHandle}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9B76C]" aria-hidden="true" />
                <a
                  href={SCHOOL_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed transition-colors hover:text-white"
                >
                  {SCHOOL_CONTACT.address}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#C49A45]/25 pt-7 text-xs text-[#FFF4E7]/75 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {SCHOOL_CONTACT.name}. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegal('privacidad')}
              className="cursor-pointer transition-colors hover:text-[#D9B76C]"
            >
              Política de privacidad
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('aviso')}
              className="cursor-pointer transition-colors hover:text-[#D9B76C]"
            >
              Aviso legal
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="cursor-pointer transition-colors hover:text-[#D9B76C]"
            >
              Política de cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
