// Junta el contenido español con su traducción inglesa.
// Lo que falte en el archivo inglés se muestra en español, así la web nunca se rompe.
import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../data/site';
import { siteEn } from '../data/site.en';
import type { Lang } from './routes';

type Image = { src: string; alt: string };

function overlay<T extends Record<string, any>>(base: T, translation: Record<string, any> | undefined): T {
  if (!translation) return base;
  const out: Record<string, any> = { ...base };
  for (const [key, value] of Object.entries(translation)) {
    if (value === undefined) continue;
    if (key === 'gallery') {
      const alts = new Map((value as Image[]).map((image) => [image.src, image.alt]));
      out.gallery = (base.gallery as Image[]).map((image) => ({ ...image, alt: alts.get(image.src) ?? image.alt }));
    } else if (key === 'videoLabel') {
      if (base.video) out.video = { ...base.video, label: value };
    } else if (key === 'portraitAlt') {
      out.portrait = { ...base.portrait, alt: value };
    } else {
      out[key] = value;
    }
  }
  return out as T;
}

const hasBody = (entry?: { body?: string }) => Boolean(entry?.body?.trim());

export type LocalizedWork = {
  id: string;
  data: CollectionEntry<'works'>['data'];
  // Entrada cuyo texto largo se muestra (la inglesa si tiene texto, si no la española).
  bodyEntry: CollectionEntry<'works'> | CollectionEntry<'works-en'>;
};

export async function getWorks(lang: Lang): Promise<LocalizedWork[]> {
  const works = (await getCollection('works')).sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0));
  const translations = lang === 'en' ? await getCollection('works-en') : [];
  return works.map((work) => {
    const translation = translations.find((entry) => entry.id === work.id);
    return {
      id: work.id,
      data: overlay(work.data, translation?.data),
      bodyEntry: translation && hasBody(translation) ? translation : work,
    };
  });
}

export async function getLocalizedDirector(lang: Lang) {
  const [director] = await getCollection('direccion');
  if (!director) return undefined;
  const translation = lang === 'en' ? (await getCollection('direccion-en')).find((entry) => entry.id === director.id) : undefined;
  return {
    id: director.id,
    data: overlay(director.data, translation?.data),
    bodyEntry: translation && hasBody(translation) ? translation : director,
  };
}

export const getSite = (lang: Lang) => (lang === 'en' ? siteEn : site);
