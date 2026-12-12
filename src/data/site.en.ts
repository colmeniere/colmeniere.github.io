// Textos en INGLÉS. Es la traducción de src/data/site.ts y tiene la misma estructura.
// Cambia solo el texto entre comillas. Las líneas marcadas con "REVISAR" son traducciones
// que conviene que revise alguien de la compañía.
import { site, type SiteText } from './site';

export const siteEn = {
  ...site,
  title: 'La Colmena CIA — dance company',
  description:
    'La Colmena CIA is a dance company with its own artistic language, touring festivals and theatres in Spain and abroad.',
  navLinks: [
    { href: '/en/works/', label: 'Works' },
    { href: '/en/laura-lopez-barrera/', label: 'Laura López Barrera' },
    { href: '/en/agenda/', label: 'Tour dates' },
    { href: '/en/company/', label: 'Company' },
    // { href: '/en/gallery/', label: 'Gallery' },
    // { href: '/en/press/', label: 'Press' },
    // { href: '/en/workshops/', label: 'Workshops' },
    { href: '/en/contact/', label: 'Contact', cta: true },
  ],
  contactInfo: {
    ...site.contactInfo,
    city: 'Seville, Spain',
  },
  home: {
    ...site.home,
    eyebrow: 'Dance company · Seville',
    photoStrip: [
      { src: '/assets/images/escaparate/Escaparate_1.jpg', alt: 'Dancers stacked in a human tower under warm light' },
      { src: '/assets/images/escaparate/Escaparate_6.jpg', alt: 'Three dancers with raised arms, blue light' },
      { src: '/assets/images/escaparate/Escaparate_10.jpg', alt: 'Silhouettes of dancers among metal structures' },
      { src: '/assets/images/escaparate/Escaparate_5.jpg', alt: 'Dancers with arms raised against an amber background' },
    ],
    // REVISAR: frase poética, traducción libre.
    tagline:
      'We emerge from dance as a company. The movement of hopelessness. Perfect, broken, empty and loud.',
    quote: '',
    quoteSource: '',
    companyTitle: 'A language built from within',
    companyHeading: ['A language', 'built', 'from within'],
    companyParagraphs: [
      'La Colmena CIA was born from the need to create a stage space where the collective and the individual coexist in creative tension. The company works through physical research, movement analysis and interdisciplinary collaboration.',
      'Based in Seville, La Colmena takes its works to festivals and theatres in Spain and abroad, building a repertoire that grows out of questions rather than answers.',
    ],
  },
  company: {
    label: 'About the company',
    title: 'Company',
    intro: 'A stage practice that treats the body as archive, as question and as a way of thinking.',
    timeline: [
      { year: '2026', text: 'Premiere of Escaparate.' },
      { year: '2025', text: 'La Colmena CIA is founded.' },
    ],
    // REVISAR: manifiesto de la compañía, traducción libre.
    statement:
      'We dance because we still cannot put into words what the body has already understood. La Colmena is a space where what does not fit into language finds its form.',
  },
  press: {
    label: 'For programmers and media',
    title: 'Press & Professionals',
    intro:
      'Download dossiers, technical riders and press images. For interviews and accreditation, write directly to the team.',
    quotes: [],
    downloads: [
      { name: 'Company dossier', type: 'PDF · La Colmena CIA · 2024', icon: '📄' },
    ],
  },
  workshops: {
    label: 'Outreach and teaching',
    title: 'Workshops',
    intro:
      "Labs, workshops and community projects that extend La Colmena's stage research to other bodies and other contexts.",
    paragraph:
      "La Colmena CIA's teaching is inseparable from its creative process. The workshops are not an add-on to the show: they are spaces for research, encounter and practice in their own right.",
    cards: [
      {
        number: '01',
        title: 'Movement lab — The swarm as score',
        description:
          'Hands-on research into collective movement: how a body works when it thinks together with others. We explore synchrony, rupture and real-time decision-making.',
        tags: ['Professional', '2–5 days', 'Max. 16 participants'],
      },
      {
        number: '02',
        title: 'Somatic performance workshop',
        description:
          'Tools for movement analysis, work on sensory attention and building your own material from bodily images.',
        tags: ['Professional training', '1–3 days', 'Max. 20 participants'],
      },
      {
        number: '03',
        title: 'Workshop for general audiences — Dance as a question',
        description:
          'An open workshop designed for people with no previous dance experience. Starting point: the everyday body as choreographic material.',
        tags: ['General public', '3–4 h', 'All ages'],
      },
      {
        number: '04',
        title: 'Tailor-made community projects',
        description:
          'Participatory creation processes designed for specific contexts: schools, neighbourhood communities, institutions and outreach projects.',
        tags: ['Tailor-made', 'Long process', 'Ask us'],
      },
      {
        number: '05',
        title: 'Teaching residency for performers',
        description:
          'A working residency for dancers developing their professional careers. Includes technique classes, a creation lab and movement dramaturgy sessions.',
        tags: ['Residency', '1–3 weeks', 'Max. 10 participants'],
      },
    ],
    conditions: [
      "Workshops can take place at La Colmena CIA's base in Seville or travel to theatres, choreographic centres and partner venues.",
      'Fees vary depending on format, length and context. Ask us about availability and terms.',
    ],
  },
  contactPage: {
    label: 'Talk to us',
    title: 'Contact',
    intro: 'For bookings, collaboration proposals or questions.',
  },
} as unknown as SiteText;
