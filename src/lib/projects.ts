import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLang, type Lang } from '../i18n/ui';

export type ProjectEntry = CollectionEntry<'projects'>;

export interface LocalizedProject {
  slug: string;
  entry: ProjectEntry;
  /** True when the requested language is missing and the default language is shown. */
  isFallback: boolean;
}

/**
 * Returns one entry per project folder in the requested language,
 * falling back to the default language, sorted by `order`.
 */
export async function getProjects(lang: Lang, { featuredOnly = false } = {}): Promise<LocalizedProject[]> {
  const entries = await getCollection('projects');
  const bySlug = new Map<string, Partial<Record<Lang, ProjectEntry>>>();

  for (const entry of entries) {
    const [slug, entryLang] = entry.id.split('/') as [string, Lang];
    bySlug.set(slug, { ...bySlug.get(slug), [entryLang]: entry });
  }

  const projects: LocalizedProject[] = [];
  for (const [slug, versions] of bySlug) {
    const entry = versions[lang] ?? versions[defaultLang] ?? Object.values(versions)[0];
    if (!entry) {
      continue;
    }
    projects.push({ slug, entry, isFallback: !versions[lang] });
  }

  return projects
    .filter((project) => !featuredOnly || project.entry.data.featured)
    .sort((a, b) => a.entry.data.order - b.entry.data.order);
}

export function slugifyTag(tag: string): string {
  return tag.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}
