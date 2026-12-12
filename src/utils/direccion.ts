import { getCollection } from 'astro:content';

export const DIRECTOR_PATH = '/laura-lopez-barrera/';

export async function getDirector() {
  const [director] = await getCollection('direccion');
  return director;
}

export const workSlug = (id: string) => id.replace(/\.[^.]+$/, '');
