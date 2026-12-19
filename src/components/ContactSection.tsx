import { type FormEvent, useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  CheckCircle2,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import {
  EXPERIENCE_LEVEL_OPTIONS,
  SCHOOL_CONTACT,
  SERVICE_FORM_OPTIONS,
  type LegalDocKey,
  type ServiceFormOption,
} from '../data/schoolData';
import { useReveal } from '../hooks/useReveal';
import { WhatsAppIcon } from './WhatsAppIcon';

const COOLDOWN_KEY = 'hv_contact_last_sent_at';
const COOLDOWN_MS = 60_000;

interface ContactSectionProps {
  selectedService: ServiceFormOption;
  onServiceChange: (service: ServiceFormOption) => void;
  onOpenLegal: (doc: LegalDocKey) => void;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  service: ServiceFormOption;
  experienceLevel: (typeof EXPERIENCE_LEVEL_OPTIONS)[number];
  message: string;
  privacyAccepted: boolean;
  website: string; // Honeypot antispam field
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function getMissingEmailJsVars(): string[] {
  const missing: string[] = [];
  if (!import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()) {
    missing.push('VITE_EMAILJS_SERVICE_ID');
  }
  if (!import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim()) {
    missing.push('VITE_EMAILJS_TEMPLATE_ID');
  }
  if (!import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()) {
    missing.push('VITE_EMAILJS_PUBLIC_KEY');
  }
  return missing;
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const trimmedName = values.fullName.trim();
  const trimmedPhone = values.phone.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 3) {
    errors.fullName = 'Introduce tu nombre y apellidos.';
  }

  const digitsOnly = trimmedPhone.replace(/\D/g, '');
  const phonePattern = /^[+\d][\d\s().-]{7,18}$/;
  if (!trimmedPhone || !phonePattern.test(trimmedPhone) || digitsOnly.length < 9 || digitsOnly.length > 15) {
    errors.phone = 'Introduce un número de teléfono válido (mínimo 9 dígitos).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
    errors.email = 'Introduce una dirección de correo electrónico válida.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Cuéntanos brevemente tu consulta (mínimo 10 caracteres).';
  }

  if (!values.privacyAccepted) {
    errors.privacyAccepted = 'Debes aceptar la política de privacidad para enviar la consulta.';
  }

  return errors;
}

export function ContactSection({
  selectedService,
  onServiceChange,
  onOpenLegal,
}: ContactSectionProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const missingEnvVars = getMissingEmailJsVars();
  const isEmailJsConfigured = missingEnvVars.length === 0;

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    service: selectedService,
    experienceLevel: 'Sin experiencia',
    message: '',
    privacyAccepted: false,
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error' | 'cooldown'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  useEffect(() => {
    setValues((prev) => ({ ...prev, service: selectedService }));
  }, [selectedService]);

  const updateField = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (field === 'service') {
      onServiceChange(value as ServiceFormOption);
    }
    if (submitState !== 'idle' && submitState !== 'success') {
      setSubmitState('idle');
      setFeedbackMessage('');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    // Antispam honeypot: silently ignore automated submissions filling hidden field
    if (values.website.trim().length > 0) {
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState('error');
      setFeedbackMessage('Revisa los campos marcados antes de enviar tu consulta.');
      return;
    }

    // Check rate-limit cooldown
    try {
      const lastSent = Number(window.localStorage.getItem(COOLDOWN_KEY) || '0');
      const elapsed = Date.now() - lastSent;
      if (lastSent > 0 && elapsed < COOLDOWN_MS) {
        const remaining = Math.ceil((COOLDOWN_MS - elapsed) / 1000);
        setCooldownSeconds(remaining);
        setSubmitState('cooldown');
        setFeedbackMessage(
          `Has enviado una consulta hace un momento. Por favor, espera ${remaining} segundos antes de enviar otra.`
        );
        return;
      }
    } catch {
      // Ignore storage access restrictions
    }

    if (!isEmailJsConfigured) {
      setSubmitState('error');
      setFeedbackMessage(
        `El envío automático aún no está activo porque faltan las variables de configuración de EmailJS: ${missingEnvVars.join(', ')}. Mientras tanto, puedes escribirnos a ${SCHOOL_CONTACT.email} o llamarnos al ${SCHOOL_CONTACT.phoneDisplay}.`
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitState('idle');
    setFeedbackMessage('');

    const serviceId = (import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '').trim();
    const templateId = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '').trim();
    const publicKey = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '').trim();

    // Note: The recipient address (hipicalosvalle@gmail.com) is fixed inside the EmailJS template
    // and is intentionally NOT sent as a client-editable parameter.
    const templateParams = {
      subject: 'Nueva consulta web - Escuela de Equitación Los Valle',
      from_name: values.fullName.trim(),
      from_email: values.email.trim(),
      reply_to: values.email.trim(),
      phone: values.phone.trim(),
      service: values.service,
      experience_level: values.experienceLevel,
      message: values.message.trim(),
      privacy_accepted: 'Sí',
      submitted_at: new Intl.DateTimeFormat('es-ES', {
        dateStyle: 'full',
        timeStyle: 'short',
        timeZone: 'Europe/Madrid',
      }).format(new Date()),
    };

    try {
      await emailjs.send(serviceId, templateId, templateParams, { publicKey });

      try {
        window.localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
      } catch {
        // Ignore storage errors
      }

      setSubmitState('success');
      setFeedbackMessage(
        'Hemos recibido tu consulta correctamente. Nos pondremos en contacto contigo lo antes posible.'
      );
      setValues({
        fullName: '',
        phone: '',
        email: '',
        service: 'Información general',
        experienceLevel: 'Sin experiencia',
        message: '',
        privacyAccepted: false,
        website: '',
      });
      onServiceChange('Información general');
      setErrors({});
    } catch {
      setSubmitState('error');
      setFeedbackMessage(
        `No hemos podido enviar tu mensaje en este momento. Por favor, inténtalo de nuevo o contáctanos directamente en ${SCHOOL_CONTACT.email} o en el ${SCHOOL_CONTACT.phoneDisplay}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contacto"
      className="border-t border-[#C49A45]/25 bg-[#FFF4E7] py-20 lg:py-28"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#C49A45] uppercase">
            Contacto
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold text-[#202020]">
            Reserva tu primera clase o pide información
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#524A46] sm:text-base">
            Estamos en Brunete (Madrid). Escríbenos a través del formulario o contacta directamente
            por teléfono, correo electrónico o Instagram.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact Details & Google Maps */}
          <div className="flex flex-col gap-7 lg:col-span-5">
            <div className="space-y-5 border-b border-[#C49A45]/30 pb-7">
              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#760F20]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#524A46] uppercase">
                    Teléfono
                  </p>
                  <a
                    href={SCHOOL_CONTACT.phoneHref}
                    className="mt-0.5 block text-lg font-semibold text-[#202020] tabular-nums transition-colors hover:text-[#760F20]"
                  >
                    {SCHOOL_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <WhatsAppIcon className="mt-1 h-4 w-4 shrink-0 text-[#1F6E43]" />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#524A46] uppercase">
                    WhatsApp
                  </p>
                  <a
                    href={SCHOOL_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-base font-medium text-[#202020] tabular-nums transition-colors hover:text-[#1F6E43]"
                  >
                    Enviar mensaje ({SCHOOL_CONTACT.phoneDisplay})
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#760F20]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#524A46] uppercase">
                    Correo electrónico
                  </p>
                  <a
                    href={SCHOOL_CONTACT.emailHref}
                    className="mt-0.5 block break-all text-base font-medium text-[#202020] transition-colors hover:text-[#760F20]"
                  >
                    {SCHOOL_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Instagram className="mt-1 h-4 w-4 shrink-0 text-[#760F20]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#524A46] uppercase">
                    Instagram
                  </p>
                  <a
                    href={SCHOOL_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-base font-medium text-[#202020] transition-colors hover:text-[#760F20]"
                  >
                    {SCHOOL_CONTACT.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#760F20]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#524A46] uppercase">
                    Ubicación
                  </p>
                  <p className="mt-0.5 text-[15px] leading-relaxed text-[#202020]">
                    {SCHOOL_CONTACT.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href={SCHOOL_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#1F6E43] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#175433] whitespace-nowrap"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={SCHOOL_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm bg-[#760F20] px-5 py-2.5 text-sm font-medium text-[#FFF4E7] transition-colors hover:bg-[#590A17] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Llamar ahora
              </a>
              <a
                href={SCHOOL_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#C8560F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A6450B] whitespace-nowrap"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                Instagram
              </a>
              <a
                href={SCHOOL_CONTACT.emailHref}
                className="inline-flex items-center gap-2 rounded-sm border border-[#760F20] bg-white px-5 py-2.5 text-sm font-medium text-[#760F20] transition-colors hover:bg-[#760F20] hover:text-[#FFF4E7] whitespace-nowrap"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Enviar correo
              </a>
              <a
                href={SCHOOL_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-[#C49A45]/60 bg-white px-5 py-2.5 text-sm font-medium text-[#202020] transition-colors hover:border-[#760F20] hover:text-[#760F20] whitespace-nowrap"
              >
                <Navigation className="h-4 w-4 text-[#760F20]" aria-hidden="true" />
                Cómo llegar
              </a>
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden rounded-sm border border-[#C49A45]/30 bg-white">
              <iframe
                title="Mapa de ubicación de Escuela de Equitación Los Valle en Brunete, Madrid"
                src={SCHOOL_CONTACT.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 sm:h-72"
              />
            </div>
          </div>

          {/* Right Column: Real EmailJS Contact Form */}
          <div className="rounded-sm border border-[#C49A45]/30 bg-white p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <h3 className="font-serif text-3xl font-semibold text-[#202020]">
              Envíanos tu consulta
            </h3>
            <p className="mt-2 text-sm text-[#524A46]">
              Los campos marcados con <span className="text-[#760F20]">*</span> son obligatorios.
            </p>

            {/* Transparent Notice when EmailJS env variables are missing */}
            {!isEmailJsConfigured && (
              <div
                role="status"
                className="mt-5 flex items-start gap-3 rounded-sm border border-[#C49A45]/50 bg-[#FFF4E7] p-4 text-sm text-[#202020]"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#760F20]"
                  aria-hidden="true"
                />
                <div className="leading-relaxed">
                  <p className="font-semibold text-[#760F20]">
                    Configuración de EmailJS pendiente
                  </p>
                  <p className="mt-1 text-[#524A46]">
                    Faltan por definir las siguientes variables de entorno para activar el envío
                    real a {SCHOOL_CONTACT.email}:{' '}
                    <span className="font-medium text-[#202020]">
                      {missingEnvVars.join(', ')}
                    </span>
                    . Consulta el archivo <code className="text-xs font-semibold">CONFIGURACION_EMAILJS.md</code> para completarlo.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Honeypot field hidden from human users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">No rellenar este campo</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) => updateField('website', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-sm font-medium text-[#202020]"
                  >
                    Nombre y apellidos <span className="text-[#760F20]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                    placeholder="Tu nombre y apellidos"
                    className={`mt-1.5 w-full rounded-sm border bg-white px-3.5 py-2.5 text-sm text-[#202020] placeholder:text-[#524A46]/55 transition-colors focus:border-[#760F20] focus:outline-none ${
                      errors.fullName ? 'border-[#9B1C1C]' : 'border-[#C49A45]/40'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="error-fullName" className="mt-1.5 text-xs font-medium text-[#9B1C1C]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-[#202020]"
                  >
                    Teléfono <span className="text-[#760F20]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    placeholder="Ej. 645 56 57 00"
                    className={`mt-1.5 w-full rounded-sm border bg-white px-3.5 py-2.5 text-sm text-[#202020] placeholder:text-[#524A46]/55 transition-colors focus:border-[#760F20] focus:outline-none ${
                      errors.phone ? 'border-[#9B1C1C]' : 'border-[#C49A45]/40'
                    }`}
                  />
                  {errors.phone && (
                    <p id="error-phone" className="mt-1.5 text-xs font-medium text-[#9B1C1C]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[#202020]"
                >
                  Correo electrónico <span className="text-[#760F20]">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  placeholder="tucorreo@ejemplo.com"
                  className={`mt-1.5 w-full rounded-sm border bg-white px-3.5 py-2.5 text-sm text-[#202020] placeholder:text-[#524A46]/55 transition-colors focus:border-[#760F20] focus:outline-none ${
                    errors.email ? 'border-[#9B1C1C]' : 'border-[#C49A45]/40'
                  }`}
                />
                {errors.email && (
                  <p id="error-email" className="mt-1.5 text-xs font-medium text-[#9B1C1C]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-medium text-[#202020]"
                  >
                    Servicio de interés
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={values.service}
                    onChange={(e) => updateField('service', e.target.value as ServiceFormOption)}
                    className="mt-1.5 w-full rounded-sm border border-[#C49A45]/40 bg-white px-3.5 py-2.5 text-sm text-[#202020] transition-colors focus:border-[#760F20] focus:outline-none"
                  >
                    {SERVICE_FORM_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-experience"
                    className="block text-sm font-medium text-[#202020]"
                  >
                    Nivel de experiencia
                  </label>
                  <select
                    id="contact-experience"
                    name="experienceLevel"
                    value={values.experienceLevel}
                    onChange={(e) =>
                      updateField(
                        'experienceLevel',
                        e.target.value as (typeof EXPERIENCE_LEVEL_OPTIONS)[number]
                      )
                    }
                    className="mt-1.5 w-full rounded-sm border border-[#C49A45]/40 bg-white px-3.5 py-2.5 text-sm text-[#202020] transition-colors focus:border-[#760F20] focus:outline-none"
                  >
                    {EXPERIENCE_LEVEL_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#202020]"
                >
                  Mensaje <span className="text-[#760F20]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Cuéntanos qué tipo de clase buscas, edad del alumno o cualquier duda que tengas."
                  className={`mt-1.5 w-full resize-y rounded-sm border bg-white px-3.5 py-2.5 text-sm text-[#202020] placeholder:text-[#524A46]/55 transition-colors focus:border-[#760F20] focus:outline-none ${
                    errors.message ? 'border-[#9B1C1C]' : 'border-[#C49A45]/40'
                  }`}
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs font-medium text-[#9B1C1C]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-3 text-sm text-[#524A46]">
                  <input
                    type="checkbox"
                    checked={values.privacyAccepted}
                    onChange={(e) => updateField('privacyAccepted', e.target.checked)}
                    aria-invalid={Boolean(errors.privacyAccepted)}
                    aria-describedby={errors.privacyAccepted ? 'error-privacy' : undefined}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded-xs border-[#C49A45]/60 accent-[#760F20]"
                  />
                  <span>
                    He leído y acepto la{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('privacidad')}
                      className="cursor-pointer font-medium text-[#760F20] underline underline-offset-2 hover:text-[#202020]"
                    >
                      política de privacidad
                    </button>{' '}
                    para que la escuela pueda responder a mi consulta.{' '}
                    <span className="text-[#760F20]">*</span>
                  </span>
                </label>
                {errors.privacyAccepted && (
                  <p id="error-privacy" className="mt-1.5 text-xs font-medium text-[#9B1C1C]">
                    {errors.privacyAccepted}
                  </p>
                )}
              </div>

              {/* Feedback Messages */}
              {submitState === 'success' && feedbackMessage && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-sm border border-[#2F6842]/40 bg-[#F1F8F3] p-4 text-sm text-[#1E442A]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p>{feedbackMessage}</p>
                </div>
              )}

              {(submitState === 'error' || submitState === 'cooldown') && feedbackMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-sm border border-[#9B1C1C]/35 bg-[#FDF2F2] p-4 text-sm text-[#7A1414]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p>{feedbackMessage}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#760F20] px-7 py-3.5 text-sm font-semibold text-[#FFF4E7] transition-colors duration-200 hover:bg-[#590A17] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Enviando consulta...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Enviar consulta
                  </>
                )}
              </button>

              {cooldownSeconds > 0 && submitState === 'cooldown' && (
                <p className="text-xs text-[#524A46]">
                  Si lo prefieres, puedes llamarnos directamente al {SCHOOL_CONTACT.phoneDisplay}.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
