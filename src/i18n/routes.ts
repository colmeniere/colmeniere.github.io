// Direcciones de cada página en español y en inglés.
// El español es el idioma principal (sin prefijo); el inglés vive bajo /en/.
export type Lang = 'es' | 'en';
export const LANGS: Lang[] = ['es', 'en'];
export const DEFAULT_LANG: Lang = 'es';

export const pages = {
  home: { es: '/', en: '/en/' },
  works: { es: '/obras/', en: '/en/works/' },
  director: { es: '/laura-lopez-barrera/', en: '/en/laura-lopez-barrera/' },
  agenda: { es: '/agenda/', en: '/en/agenda/' },
  company: { es: '/compania/', en: '/en/company/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  gallery: { es: '/galeria/', en: '/en/gallery/' },
  press: { es: '/prensa/', en: '/en/press/' },
  workshops: { es: '/talleres/', en: '/en/workshops/' },
} as const;

export type PageKey = keyof typeof pages;

export const pageUrl = (page: PageKey, lang: Lang) => pages[page][lang];
export const workUrl = (slug: string, lang: Lang) => `${pages.works[lang]}${slug}/`;

export function langFromPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'es';
}

// La misma página en el otro idioma (para el selector es | en y los enlaces hreflang).
export function translatePath(pathname: string, to: Lang): string {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const from = langFromPath(path);
  if (from === to) return path;
  let best: { prefix: string; target: string } | undefined;
  for (const page of Object.values(pages)) {
    const prefix = page[from];
    if (path.startsWith(prefix) && (!best || prefix.length > best.prefix.length)) {
      best = { prefix, target: page[to] };
    }
  }
  return best ? best.target + path.slice(best.prefix.length) : pages.home[to];
}
