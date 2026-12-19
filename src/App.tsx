import { useCallback, useState } from 'react';
import { AboutAndServices } from './components/AboutAndServices';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroAndIntro } from './components/HeroAndIntro';
import { LegalModal } from './components/LegalModal';
import { ProgramsAndMethod } from './components/ProgramsAndMethod';
import {
  GALLERY_ITEMS,
  SCHOOL_CONTACT,
  type GalleryItem,
  type LegalDocKey,
  type ServiceFormOption,
} from './data/schoolData';
import { WhatsAppIcon } from './components/WhatsAppIcon';

export default function App() {
  const [selectedService, setSelectedService] =
    useState<ServiceFormOption>('Información general');
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);
  const [externalLightboxItem, setExternalLightboxItem] = useState<GalleryItem | null>(null);

  const scrollToContact = useCallback(() => {
    const target = document.getElementById('contacto');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const firstInput = document.getElementById('contact-fullName');
      if (firstInput) {
        window.setTimeout(() => {
          firstInput.focus({ preventScroll: true });
        }, 500);
      }
    }
  }, []);

  const handleSelectService = useCallback(
    (service: ServiceFormOption) => {
      setSelectedService(service);
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleOpenBrochure = useCallback(() => {
    const brochureItem = GALLERY_ITEMS.find((item) => item.id === 'g-brochure') ?? null;
    setExternalLightboxItem(brochureItem);
  }, []);

  const handleClearExternalLightbox = useCallback(() => {
    setExternalLightboxItem(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF4E7] text-[#202020]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#760F20] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FFF4E7]"
      >
        Saltar al contenido principal
      </a>

      <Header onReserveClick={scrollToContact} />

      <main id="contenido-principal">
        <HeroAndIntro
          onReserveClick={scrollToContact}
          onOpenBrochure={handleOpenBrochure}
        />
        <AboutAndServices
          onSelectService={handleSelectService}
          onOpenBrochure={handleOpenBrochure}
        />
        <ProgramsAndMethod onSelectService={handleSelectService} />
        <GallerySection
          externalLightboxItem={externalLightboxItem}
          onClearExternalLightbox={handleClearExternalLightbox}
        />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          onOpenLegal={setActiveLegalDoc}
        />
      </main>

      <Footer onOpenLegal={setActiveLegalDoc} />

      <LegalModal docKey={activeLegalDoc} onClose={() => setActiveLegalDoc(null)} />

      {/* Discreet Floating WhatsApp Quick Link */}
      <a
        href={SCHOOL_CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp con Escuela de Equitación Los Valle"
        className="fixed right-4 bottom-4 z-30 inline-flex h-12 items-center gap-2 rounded-full bg-[#1F6E43] px-4 text-sm font-medium text-white shadow-[0_8px_24px_rgba(20,11,9,0.28)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#175433] sm:right-6 sm:bottom-6"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
