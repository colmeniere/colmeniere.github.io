import { defineCollection, z } from 'astro:content';

const labelledValue = z.object({ label: z.string(), value: z.string() });
const agendaEvent = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use the date format YYYY-MM-DD'),
  venue: z.string(),
  city: z.string(),
  country: z.string(),
  label: z.string().default('Info'),
  url: z.string().optional(),
  title: z.string().optional(),
});

const works = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    headerImage: z.string(),
    year: z.number(),
    status: z.enum(['gira', 'creacion', 'archivo']),
    statusLabel: z.string(),
    duration: z.string(),
    format: z.string(),
    cardMeta: z.string(),
    cardDescription: z.string(),
    synopsis: z.string(),
    availability: z.string(),
    performers: z.string().optional(),
    language: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    credits: z.array(z.object({ role: z.string(), name: z.string() })).default([]),
    technical: z.array(labelledValue).default([]),
    support: z.array(z.string()).default([]),
    video: z.object({
      youtubeUrl: z.string().url(),
      label: z.string(),
    }).optional(),
    gallery: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    galleryCredit: z.string().optional(),
    pressQuotes: z.array(z.object({ source: z.string(), text: z.string() })).default([]),
    dossierUrl: z.string().optional(),
    // Nombre de quien firma la obra. Si coincide con la directora, enlaza a su página.
    creator: z.string().optional(),
    agenda: z.array(agendaEvent).default([]),
  }),
});

const image = z.object({ src: z.string(), alt: z.string() });

// Página de la directora: src/content/direccion/laura-lopez-barrera.md
const direccion = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    portrait: image,
    portraitCredit: z.string().optional(),
    statement: z.string().optional(),
    shortBio: z.string(),
    facts: z.array(labelledValue).default([]),
    timeline: z.array(z.object({ year: z.string(), text: z.string() })).default([]),
    gallery: z.array(image).default([]),
    galleryCredit: z.string().optional(),
    video: z.object({ youtubeUrl: z.string().url(), label: z.string() }).optional(),
    quotes: z.array(z.object({ source: z.string(), text: z.string() })).default([]),
    downloads: z.array(z.object({ name: z.string(), detail: z.string(), url: z.string() })).default([]),
    instagram: z.string().url().optional(),
  }),
});

export const collections = { works, direccion };
