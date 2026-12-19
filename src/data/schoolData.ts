export const BRAND_ASSETS = {
  logoHorizontal: '/assets/aistudio/h3_fc4308be.jpeg',
  logoCircular: '/assets/aistudio/h1_9659de1c.jpeg',
  logoEmblem: '/assets/aistudio/h2_4d5204c7.jpeg',
  brochure: '/assets/aistudio/folleto_aed135d3.jpeg',
} as const;

export const SCHOOL_PHOTOS = {
  hero: '/src/assets/images/hero_equestrian_1797676764951.jpg',
  dressage: '/src/assets/images/service_dressage_1797676765993.jpg',
  showJumping: '/src/assets/images/service_showjumping_1797676765044.jpg',
  kidsInitiation: '/src/assets/images/service_kids_initiation_1797676766284.jpg',
  trailRide: '/src/assets/images/service_trail_ride_1797676768314.jpg',
  careGrooming: '/src/assets/images/service_care_grooming_1797676767689.jpg',
} as const;

export const SCHOOL_CONTACT = {
  name: 'Escuela de Equitación Los Valle',
  phoneDisplay: '645 56 57 00',
  phoneHref: 'tel:+34645565700',
  whatsappUrl:
    'https://wa.me/34645565700?text=Hola%2C%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20las%20clases%20en%20Escuela%20de%20Equitaci%C3%B3n%20Los%20Valle.',
  email: 'hipicalosvalle@gmail.com',
  emailHref: 'mailto:hipicalosvalle@gmail.com',
  instagramHandle: '@hipicalosvalle',
  instagramUrl: 'https://www.instagram.com/hipicalosvalle/',
  address: 'Carril de Carboneros, a 100 metros de la M-600, Km 39, 3, 28690 Brunete, Madrid',
  addressShort: 'Brunete, Madrid',
  // Neutral geographic pin (40.375254, -4.011150) with no third-party place/business association
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=40.375254,-4.011150',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=40.375254,-4.011150&hl=es&z=15&output=embed',
} as const;

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Contacto', href: '#contacto' },
] as const;

export const SERVICE_FORM_OPTIONS = [
  'Iniciación y primeros pasos',
  'Doma clásica',
  'Salto',
  'Clases para niños',
  'Clases para adultos',
  'Campamentos y actividades',
  'Paseos por el campo',
  'Información general',
] as const;

export type ServiceFormOption = (typeof SERVICE_FORM_OPTIONS)[number];

export const EXPERIENCE_LEVEL_OPTIONS = [
  'Sin experiencia',
  'Principiante',
  'Intermedio',
  'Avanzado',
] as const;

export interface SchoolService {
  id: string;
  number: string;
  title: string;
  description: string;
  formOption: ServiceFormOption;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  variant: 'featured' | 'standard' | 'editorial';
}

export const SCHOOL_SERVICES: SchoolService[] = [
  {
    id: 'iniciacion',
    number: '01',
    title: 'Iniciación y primeros pasos',
    description:
      'Clases para quienes quieren iniciarse en el mundo de la equitación y aprender sus fundamentos en un entorno tranquilo y seguro.',
    formOption: 'Iniciación y primeros pasos',
    image: SCHOOL_PHOTOS.kidsInitiation,
    imageAlt: 'Niña con casco y chaleco protector montando un poni en clase de iniciación guiada por una instructora',
    imagePosition: 'object-[center_22%]',
    variant: 'featured',
  },
  {
    id: 'doma-clasica',
    number: '02',
    title: 'Doma clásica',
    description:
      'Enseñanza y práctica de doma clásica adaptada al nivel del alumno, cuidando el equilibrio, el asiento y la comunicación con el caballo.',
    formOption: 'Doma clásica',
    image: SCHOOL_PHOTOS.dressage,
    imageAlt: 'Clase de doma clásica al aire libre en pista de arena con caballo castaño en trote reunido',
    imagePosition: 'object-center',
    variant: 'standard',
  },
  {
    id: 'salto',
    number: '03',
    title: 'Salto',
    description:
      'Clases de salto de obstáculos para aprender la técnica, ganar confianza y progresar en esta disciplina.',
    formOption: 'Salto',
    image: SCHOOL_PHOTOS.showJumping,
    imageAlt: 'Jinete superando un obstáculo blanco y burdeos en una clase de salto al aire libre',
    imagePosition: 'object-[center_25%]',
    variant: 'standard',
  },
  {
    id: 'todos-los-niveles',
    number: '04',
    title: 'Clases adaptadas a todos los niveles',
    description:
      'Actividades para niños y adultos, desde principiantes hasta alumnos con experiencia, respetando el ritmo y los objetivos de cada jinete.',
    formOption: 'Información general',
    image: SCHOOL_PHOTOS.hero,
    imageAlt: 'Jinete adulto montando a caballo en pista de arena al atardecer en un entorno natural',
    imagePosition: 'object-[70%_center]',
    variant: 'standard',
  },
  {
    id: 'campamentos',
    number: '05',
    title: 'Campamentos y más actividades',
    description:
      'Actividades ecuestres y propuestas especiales para convivir y disfrutar plenamente del mundo del caballo en compañía.',
    formOption: 'Campamentos y actividades',
    variant: 'editorial',
  },
  {
    id: 'conocimientos-basicos',
    number: '06',
    title: 'Conocimientos básicos y primeras enseñanzas',
    description:
      'Aprendizaje de los cuidados diarios, manejo seguro y conocimientos fundamentales relacionados con los caballos.',
    formOption: 'Información general',
    image: SCHOOL_PHOTOS.careGrooming,
    imageAlt: 'Alumna cepillando a un caballo tordo rodado en el patio de las cuadras',
    imagePosition: 'object-[center_20%]',
    variant: 'standard',
  },
  {
    id: 'paseos-campo',
    number: '07',
    title: 'Paseos por el campo',
    description:
      'Experiencias a caballo en un entorno natural por los caminos del entorno de Brunete, disfrutando de la calma y el paisaje.',
    formOption: 'Paseos por el campo',
    image: SCHOOL_PHOTOS.trailRide,
    imageAlt: 'Dos jinetes paseando a caballo por un camino natural entre encinas en el entorno de Brunete',
    imagePosition: 'object-center',
    variant: 'featured',
  },
];

export const ABOUT_HIGHLIGHTS = [
  'Enseñanza adaptada a todos los niveles',
  'Clases para niños y adultos',
  'Aprendizaje progresivo',
  'Contacto cercano con los caballos y el entorno natural',
  'Grupos reducidos de 3-4 personas',
] as const;

export const TEACHING_PILLARS = [
  {
    number: '01',
    title: 'Atención personalizada',
    description:
      'Cada alumno recibe un seguimiento cercano en pista para consolidar postura, equilibrio y confianza paso a paso.',
  },
  {
    number: '02',
    title: 'Clases de 3-4 personas',
    description:
      'Grupos reducidos que permiten aprovechar cada sesión, trabajar con calma y cuidar la seguridad de jinetes y caballos.',
  },
  {
    number: '03',
    title: 'Aprendizaje progresivo',
    description:
      'Avanzamos desde el primer contacto y los conocimientos básicos hasta las disciplinas de doma clásica y salto.',
  },
  {
    number: '04',
    title: 'Todas las edades y niveles',
    description:
      'Sesiones organizadas para niños y adultos, tanto si es la primera vez que suben a un caballo como si ya cuentan con experiencia.',
  },
] as const;

export type GalleryCategory = 'todas' | 'clases' | 'disciplinas' | 'entorno';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  subtitle: string;
  category: Exclude<GalleryCategory, 'todas'>;
  spanClass?: string;
  objectPosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-hero',
    src: SCHOOL_PHOTOS.hero,
    alt: 'Jinete montando un caballo castaño oscuro en pista de arena al atardecer',
    caption: 'Pista al atardecer',
    subtitle: 'Clases en entorno natural',
    category: 'entorno',
    spanClass: 'md:col-span-2',
    objectPosition: 'object-[68%_center]',
  },
  {
    id: 'g-kids',
    src: SCHOOL_PHOTOS.kidsInitiation,
    alt: 'Niña con casco y chaleco de seguridad aprendiendo a montar junto a su profesora',
    caption: 'Iniciación infantil',
    subtitle: 'Seguridad y confianza desde el primer día',
    category: 'clases',
    objectPosition: 'object-[center_20%]',
  },
  {
    id: 'g-dressage',
    src: SCHOOL_PHOTOS.dressage,
    alt: 'Jinete en clase de doma clásica sobre caballo castaño',
    caption: 'Doma clásica',
    subtitle: 'Equilibrio y armonía en pista',
    category: 'disciplinas',
    objectPosition: 'object-center',
  },
  {
    id: 'g-jumping',
    src: SCHOOL_PHOTOS.showJumping,
    alt: 'Caballo y jinete realizando un salto de obstáculos en pista exterior',
    caption: 'Salto de obstáculos',
    subtitle: 'Técnica y progresión',
    category: 'disciplinas',
    objectPosition: 'object-[center_22%]',
  },
  {
    id: 'g-grooming',
    src: SCHOOL_PHOTOS.careGrooming,
    alt: 'Cuidado y cepillado de un caballo tordo antes de montar',
    caption: 'Cuidado del caballo',
    subtitle: 'Conocimientos básicos y manejo',
    category: 'clases',
    objectPosition: 'object-[center_20%]',
  },
  {
    id: 'g-trail',
    src: SCHOOL_PHOTOS.trailRide,
    alt: 'Paseo a caballo por el campo en el entorno natural de Madrid',
    caption: 'Paseos por el campo',
    subtitle: 'Naturaleza en Brunete',
    category: 'entorno',
    spanClass: 'md:col-span-2',
    objectPosition: 'object-center',
  },
  {
    id: 'g-brochure',
    src: BRAND_ASSETS.brochure,
    alt: 'Folleto oficial de Escuela de Equitación Los Valle',
    caption: 'Folleto oficial',
    subtitle: 'Resumen de servicios y actividades',
    category: 'clases',
    objectPosition: 'object-top',
  },
];

export type LegalDocKey = 'privacidad' | 'aviso' | 'cookies';

export interface LegalDocument {
  key: LegalDocKey;
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}

export const LEGAL_DOCUMENTS: Record<LegalDocKey, LegalDocument> = {
  privacidad: {
    key: 'privacidad',
    title: 'Política de privacidad',
    updated: 'Escuela de Equitación Los Valle · Brunete, Madrid',
    sections: [
      {
        heading: '1. Responsable del tratamiento',
        body: 'Los datos personales facilitados a través del formulario de contacto de esta web son tratados por Escuela de Equitación Los Valle, con ubicación en Carril de Carboneros, a 100 metros de la M-600, Km 39, 3, 28690 Brunete, Madrid. Correo electrónico de contacto: hipicalosvalle@gmail.com. Teléfono: 645 56 57 00.',
      },
      {
        heading: '2. Finalidad del tratamiento',
        body: 'La información que nos envíes mediante el formulario se utiliza únicamente para atender tu consulta, ofrecer información sobre nuestras clases, actividades, paseos o campamentos y coordinar la respuesta por teléfono o correo electrónico.',
      },
      {
        heading: '3. Base legal y conservación',
        body: 'El tratamiento se basa en el consentimiento expreso que otorgas al marcar la casilla de aceptación de esta política y enviar tu solicitud. Los datos se conservarán durante el tiempo estrictamente necesario para gestionar la consulta y la posible relación con el alumno o la familia.',
      },
      {
        heading: '4. Destinatarios y derechos',
        body: 'El envío técnico del formulario se realiza a través del servicio EmailJS hacia el correo oficial hipicalosvalle@gmail.com. No cedemos tus datos a terceros con fines comerciales. Puedes ejercer tus derechos de acceso, rectificación, supresión, limitación u oposición escribiendo a hipicalosvalle@gmail.com.',
      },
    ],
  },
  aviso: {
    key: 'aviso',
    title: 'Aviso legal',
    updated: 'Escuela de Equitación Los Valle · Brunete, Madrid',
    sections: [
      {
        heading: '1. Datos identificativos',
        body: 'Esta página web tiene como finalidad informar sobre los servicios de Escuela de Equitación Los Valle, situada en Carril de Carboneros, a 100 metros de la M-600, Km 39, 3, 28690 Brunete, Madrid. Para cualquier consulta puedes escribir a hipicalosvalle@gmail.com o llamar al 645 56 57 00.',
      },
      {
        heading: '2. Uso del sitio web',
        body: 'El usuario se compromete a hacer un uso adecuado de los contenidos y formularios ofrecidos en esta web y a no emplearlos para realizar actividades ilícitas o enviar comunicaciones no solicitadas o fraudulentas.',
      },
      {
        heading: '3. Propiedad intelectual e identidad de marca',
        body: 'Los logotipos oficiales de Escuela de Equitación Los Valle, así como los textos, diseño y materiales gráficos presentados en este sitio, pertenecen a la escuela o se utilizan con la debida autorización. Queda prohibida su reproducción sin consentimiento previo.',
      },
      {
        heading: '4. Enlaces externos',
        body: 'Esta web incluye enlaces externos a servicios de terceros como Google Maps e Instagram. Escuela de Equitación Los Valle no se responsabiliza del contenido ni de las políticas de privacidad de dichos sitios externos.',
      },
    ],
  },
  cookies: {
    key: 'cookies',
    title: 'Política de cookies',
    updated: 'Escuela de Equitación Los Valle · Brunete, Madrid',
    sections: [
      {
        heading: '1. Qué cookies utiliza esta web',
        body: 'Este sitio web no utiliza cookies publicitarias ni herramientas de seguimiento comercial propias. Únicamente emplea el almacenamiento local técnico del navegador cuando es necesario para proteger el formulario de contacto frente a envíos repetidos en pocos segundos.',
      },
      {
        heading: '2. Servicios de terceros integrados',
        body: 'La sección de contacto integra un mapa interactivo de Google Maps. Al visualizar o interactuar con dicho mapa, Google puede aplicar sus propias cookies y políticas de privacidad según tu configuración de navegador.',
      },
      {
        heading: '3. Cómo gestionar las cookies',
        body: 'Puedes permitir, bloquear o eliminar las cookies instaladas en tu dispositivo mediante la configuración de las opciones de tu navegador habitual (Chrome, Safari, Firefox o Edge).',
      },
    ],
  },
};
