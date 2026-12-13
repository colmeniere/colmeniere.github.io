// Textos fijos de la web (botones, títulos de secciones, avisos) en los dos idiomas.
// Cada línea tiene el texto en español (es) y en inglés (en). Cambia solo lo que está entre comillas.
// Los textos propios de la compañía están en src/data/site.ts (español) y src/data/site.en.ts (inglés).
import type { Lang } from './routes';

const ui = {
  // Menú y estructura
  mainNav: { es: 'Navegación principal', en: 'Main navigation' },
  mobileNav: { es: 'Menú móvil', en: 'Mobile menu' },
  home: { es: 'Inicio', en: 'Home' },
  openMenu: { es: 'Abrir menú', en: 'Open menu' },
  language: { es: 'Idioma', en: 'Language' },
  footer: { es: 'Pie de página', en: 'Footer' },
  footerTagline: { es: 'Compañía de danza con sede en Sevilla.', en: 'Dance company based in Seville.' },
  footerDirection: { es: 'Dirección artística', en: 'Artistic direction' },
  footerSections: { es: 'Secciones', en: 'Sections' },
  footerProfessionals: { es: 'Profesionales', en: 'Professionals' },
  footerBooking: { es: 'Contratación', en: 'Booking' },
  footerFollow: { es: 'Síguenos', en: 'Follow us' },
  footerContact: { es: 'Contacto', en: 'Contact' },
  footerRights: { es: 'Todos los derechos reservados.', en: 'All rights reserved.' },
  enlargedImage: { es: 'Imagen ampliada', en: 'Enlarged image' },
  closeImage: { es: 'Cerrar imagen', en: 'Close image' },
  backgroundVideo: { es: 'Vídeo de fondo', en: 'Background video' },

  // Portada
  heroLabel: { es: 'Portada', en: 'Home' },
  viewWorks: { es: 'Ver obras', en: 'See the works' },
  meetLaura: { es: 'Conoce a Laura', en: 'Meet Laura' },
  scrollToFeatured: { es: 'Bajar a la obra destacada', en: 'Scroll to the featured work' },
  artisticDirection: { es: 'Dirección artística', en: 'Artistic direction' },
  companyImages: { es: 'Imágenes de la compañía', en: 'Company photos' },
  tour: { es: 'Gira', en: 'Tour' },
  tourHistory: { es: 'Historial de gira', en: 'Past performances' },
  upcomingShows: { es: 'Próximas funciones', en: 'Upcoming performances' },
  latestShows: { es: 'Últimas funciones', en: 'Recent performances' },
  fullAgenda: { es: 'Agenda completa →', en: 'All tour dates →' },
  noShows: { es: 'No hay funciones anunciadas.', en: 'No performances announced.' },
  featuredQuote: { es: 'Crítica destacada', en: 'Featured review' },
  theCompany: { es: 'La compañía', en: 'The company' },
  aboutCompany: { es: 'Sobre la compañía →', en: 'About the company →' },
  bookTitle: { es: '¿Quieres programar una obra?', en: 'Would you like to book a show?' },
  bookText: { es: 'Contacta para consultar disponibilidad, fichas técnicas y condiciones.', en: 'Get in touch for availability, technical riders and fees.' },
  requestInfo: { es: 'Solicitar información →', en: 'Request information →' },
  downloadDossier: { es: 'Descargar dossier', en: 'Download dossier' },

  // Obras
  works: { es: 'Obras', en: 'Works' },
  repertoire: { es: 'Repertorio', en: 'Repertoire' },
  worksDescription: { es: 'Repertorio de La Colmena CIA: obras en gira, en creación y archivo.', en: 'Repertoire of La Colmena CIA: works on tour, in development and in the archive.' },
  worksIntro: { es: 'Piezas de danza creadas desde la investigación corporal, disponibles para teatros y festivales.', en: 'Dance pieces built from physical research, available for theatres and festivals.' },
  goToSection: { es: 'Ir a sección', en: 'Go to section' },
  statusGira: { es: 'En gira', en: 'On tour' },
  statusCreacion: { es: 'En creación', en: 'In development' },
  statusArchivo: { es: 'Archivo', en: 'Archive' },
  bookAnyTitle: { es: '¿Quieres programar alguna obra?', en: 'Would you like to book one of our works?' },
  featuredWork: { es: 'Obra destacada', en: 'Featured work' },
  aWorkBy: { es: 'Una creación de', en: 'A work by' },
  discoverWork: { es: 'Descubrir la obra', en: 'Discover the work' },
  watchTeaser: { es: 'Ver teaser', en: 'Watch the teaser' },
  view: { es: 'Ver', en: 'See' },
  factYear: { es: 'Año', en: 'Year' },
  factDuration: { es: 'Duración', en: 'Running time' },
  factFormat: { es: 'Formato', en: 'Format' },
  factPerformers: { es: 'Intérpretes', en: 'Performers' },
  factLanguage: { es: 'Idioma', en: 'Language' },
  factAvailability: { es: 'Disponibilidad', en: 'Availability' },
  aboutWork: { es: 'Sobre la obra', en: 'About the work' },
  gallery: { es: 'Galería', en: 'Gallery' },
  images: { es: 'Imágenes', en: 'Images' },
  press: { es: 'Prensa', en: 'Press' },
  theySaid: { es: 'Han dicho', en: 'What they said' },
  forProgrammers: { es: 'Para programadores', en: 'For programmers' },
  sheets: { es: 'Fichas', en: 'Fact sheets' },
  artisticSheet: { es: 'Ficha artística', en: 'Credits' },
  technicalSheet: { es: 'Ficha técnica resumida', en: 'Technical summary' },
  support: { es: 'Apoyos y residencias', en: 'Support and residencies' },
  downloadDossierPdf: { es: 'Descargar dossier PDF', en: 'Download dossier (PDF)' },
  upcoming: { es: 'Próximas', en: 'Upcoming' },
  scheduledShows: { es: 'Funciones programadas', en: 'Scheduled performances' },
  upcomingShowsOf: { es: 'Próximas funciones de', en: 'Upcoming performances of' },
  history: { es: 'Historial', en: 'History' },
  historyOf: { es: 'Historial de', en: 'History of' },
  pastShowOne: { es: 'función realizada', en: 'performance' },
  pastShowMany: { es: 'funciones realizadas', en: 'performances' },
  bookThisTitle: { es: '¿Quieres programar esta obra?', en: 'Would you like to book this work?' },
  bookThisText: { es: 'Escríbenos para fichas técnicas, material gráfico y disponibilidad.', en: 'Write to us for technical riders, press images and availability.' },
  talkToCompany: { es: 'Hablar con la compañía →', en: 'Talk to the company →' },

  // Página de Laura
  directorTitleSuffix: { es: 'coreógrafa y directora de', en: 'choreographer and director of' },
  biography: { es: 'Biografía', en: 'Biography' },
  creations: { es: 'Creaciones', en: 'Works' },
  artisticStatement: { es: 'Declaración artística', en: 'Artistic statement' },
  aboutLaura: { es: 'Sobre Laura', en: 'About Laura' },
  facts: { es: 'Datos', en: 'Facts' },
  inBrief: { es: 'En breve', en: 'At a glance' },
  path: { es: 'Recorrido', en: 'Career' },
  career: { es: 'Trayectoria', en: 'Career highlights' },
  careerOf: { es: 'Trayectoria de', en: 'Career of' },
  allWorks: { es: 'Todas las obras →', en: 'All works →' },
  onStage: { es: 'En escena', en: 'On stage' },
  video: { es: 'Vídeo', en: 'Video' },
  lauraInMotion: { es: 'Laura en movimiento', en: 'Laura in motion' },
  whatTheySay: { es: 'Lo que dicen de ella', en: 'What they say about her' },
  forMedia: { es: 'Para medios', en: 'For the media' },
  downloads: { es: 'Descargas', en: 'Downloads' },
  contactWith: { es: 'Contactar con', en: 'Contact' },
  contactLauraText: { es: 'Para creaciones, colaboraciones, docencia o entrevistas, escribe a la compañía.', en: 'For commissions, collaborations, teaching or interviews, write to the company.' },
  write: { es: 'Escribir →', en: 'Write →' },

  // Compañía
  seePage: { es: 'Ver su página →', en: 'See her page →' },
  manifesto: { es: 'Manifiesto', en: 'Manifesto' },
  timeline: { es: 'Línea de tiempo', en: 'Timeline' },
  companyHistory: { es: 'Historia de la compañía', en: 'Company history' },
  team: { es: 'Equipo', en: 'Team' },
  whoMakes: { es: 'Quiénes hacen La Colmena', en: 'The people behind La Colmena' },
  collaborateTitle: { es: '¿Quieres colaborar con la compañía?', en: 'Would you like to work with the company?' },
  collaborateText: { es: 'Si tienes una propuesta artística, pedagógica o de mediación, escríbenos.', en: 'If you have an artistic, teaching or outreach proposal, write to us.' },
  proposeCollab: { es: 'Proponer colaboración →', en: 'Propose a collaboration →' },

  // Agenda
  agenda: { es: 'Agenda', en: 'Tour dates' },
  agendaLabel: { es: 'Gira 2025–2026', en: 'Tour 2025–2026' },
  agendaDescription: { es: 'Próximas funciones y gira de La Colmena CIA.', en: 'Upcoming performances and tour dates of La Colmena CIA.' },
  agendaIntro: { es: 'Próximas funciones y pasadas de La Colmena CIA. Para contratación, contacta directamente con la compañía.', en: 'Upcoming and past performances of La Colmena CIA. For bookings, contact the company directly.' },
  onTour: { es: 'En gira', en: 'On tour' },
  noUpcoming: { es: 'No hay próximas funciones anunciadas.', en: 'No upcoming performances announced.' },
  past: { es: 'Pasado', en: 'Past' },
  pastShows: { es: 'Historial de funciones', en: 'Past performances' },
  noPast: { es: 'Todavía no hay funciones anteriores.', en: 'No past performances yet.' },
  bookCompanyTitle: { es: '¿Quieres programar la compañía?', en: 'Would you like to book the company?' },
  bookCompanyText: { es: 'Contacta para consultar disponibilidad de fechas y obras.', en: 'Get in touch to check available dates and works.' },
  writeCompany: { es: 'Escribir a la compañía →', en: 'Write to the company →' },

  // Contacto
  general: { es: 'General', en: 'General' },
  programmers: { es: 'Programadores', en: 'Programmers' },
  downloadDossierOf: { es: 'Descargar dossier de', en: 'Download the dossier for' },
  sheetsOnRequest: { es: 'Fichas técnicas y material gráfico bajo petición.', en: 'Technical riders and press images on request.' },

  // Galería
  galleryLabel: { es: 'Archivo visual', en: 'Visual archive' },
  galleryDescription: { es: 'Archivo fotográfico de La Colmena CIA.', en: 'Photo archive of La Colmena CIA.' },
  galleryIntro: { es: 'Imágenes de las obras, procesos y espacios de La Colmena CIA.', en: 'Images of the works, processes and spaces of La Colmena CIA.' },
  photoArchive: { es: 'Archivo fotográfico', en: 'Photo archive' },
  image: { es: 'imagen', en: 'image' },
  imagesLower: { es: 'imágenes', en: 'images' },
  noImages: { es: 'Todavía no hay imágenes en el archivo.', en: 'There are no images in the archive yet.' },
  needImagesTitle: { es: '¿Necesitas material gráfico?', en: 'Need press images?' },
  needImagesText: { es: 'Contacta con la compañía para solicitar fotografías en alta resolución.', en: 'Contact the company to request high-resolution photos.' },
  requestMaterial: { es: 'Solicitar material →', en: 'Request material →' },

  // Talleres
  workshopsDescription: { es: 'Laboratorios, workshops y proyectos comunitarios.', en: 'Labs, workshops and community projects.' },
  formats: { es: 'Formatos', en: 'Formats' },
  proposals: { es: 'Propuestas', en: 'Programmes' },
  conditions: { es: 'Condiciones', en: 'Conditions' },
  practicalInfo: { es: 'Información práctica', en: 'Practical information' },
  workshopTitle: { es: '¿Quieres llevar un taller a tu espacio?', en: 'Would you like to host a workshop?' },
  workshopText: { es: 'Diseñamos sesiones a medida para teatros, centros educativos y proyectos comunitarios.', en: 'We design tailored sessions for theatres, schools and community projects.' },
  checkDates: { es: 'Consultar fechas →', en: 'Check dates →' },

  // Prensa
  pressDescription: { es: 'Descarga dossiers, fichas técnicas y material gráfico.', en: 'Download dossiers, technical riders and press images.' },
  reviews: { es: 'Crítica', en: 'Reviews' },
  pressQuotes: { es: 'Press quotes', en: 'Press quotes' },
  professionalMaterial: { es: 'Material profesional', en: 'Professional material' },
  pressTitle: { es: '¿Necesitas acreditación o imágenes?', en: 'Need accreditation or images?' },
  pressText: { es: 'Escríbenos y te compartimos el material adecuado para prensa y programación.', en: 'Write to us and we will send you the right material for press and programming.' },
  contactPress: { es: 'Contactar con prensa →', en: 'Contact press →' },
} satisfies Record<string, Record<Lang, string>>;

export type UiKey = keyof typeof ui;

export function useUi(lang: Lang) {
  return Object.fromEntries(Object.entries(ui).map(([key, value]) => [key, value[lang]])) as Record<UiKey, string>;
}

// Traducción de países y botones de la agenda (las fechas se escriben una sola vez, en español).
// Si añades una función en otro país, añade aquí su nombre en inglés.
export const agendaWords: Record<string, string> = {
  'España': 'Spain',
  'Francia': 'France',
  'Portugal': 'Portugal',
  'Italia': 'Italy',
  'Alemania': 'Germany',
  'Reino Unido': 'United Kingdom',
  'Entradas': 'Tickets',
  'Programa': 'Programme',
  'Información': 'Information',
  'Info': 'Info',
};

export const translateAgendaWord = (word: string, lang: Lang) => (lang === 'en' ? agendaWords[word] ?? word : word);
