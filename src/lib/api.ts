import { profile, skills, spokenLanguages } from '../data/profile';
import { getProjects } from './projects';
import type { Lang } from '../i18n/ui';

export const endpoints = ['profile', 'skills', 'projects', 'contact'] as const;
export type Endpoint = (typeof endpoints)[number];

const skillKeys = ['backend', 'frontend', 'integrations', 'practices'];

/** The data behind the hero's API playground and the static /api/<endpoint>.json files. */
export async function apiResponses(lang: Lang): Promise<Record<Endpoint, unknown>> {
  const years = new Date().getFullYear() - profile.careerStartYear;
  const projects = await getProjects(lang);

  return {
    profile: {
      name: profile.name,
      role: profile.title[lang],
      experience: lang === 'id' ? `${years}+ tahun` : `${years}+ years`,
      location: profile.location,
      languages: spokenLanguages[lang],
      open_to_work: true,
    },
    skills: Object.fromEntries(skills.map((group, index) => [skillKeys[index] ?? `group_${index}`, group.items])),
    projects: projects.map(({ slug, entry }) => ({
      slug,
      title: entry.data.title,
      period: entry.data.period,
      status: entry.data.status,
    })),
    contact: {
      email: profile.contact.email,
      whatsapp: `https://wa.me/${profile.contact.whatsapp}`,
      ...Object.fromEntries(profile.socials.map((social) => [social.label.toLowerCase(), social.url])),
    },
  };
}
