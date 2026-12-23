import {
  siCodeigniter,
  siFirebase,
  siGit,
  siGooglecloud,
  siInertia,
  siLaravel,
  siMysql,
  siNextdotjs,
  siOpenapiinitiative,
  siPhp,
  siPostgresql,
  siPusher,
  siReact,
  siRedis,
  siSocketdotio,
  siTailwindcss,
  siTypescript,
  siXendit,
  siZoom,
  type SimpleIcon,
} from 'simple-icons';

/** Skill or stack names (as written in profile.ts and project files) mapped to their brand logo. */
const icons: Record<string, SimpleIcon> = {
  php: siPhp,
  laravel: siLaravel,
  blade: siLaravel,
  codeigniter: siCodeigniter,
  mysql: siMysql,
  postgresql: siPostgresql,
  redis: siRedis,
  react: siReact,
  'inertia.js': siInertia,
  'next.js': siNextdotjs,
  typescript: siTypescript,
  'tailwind css': siTailwindcss,
  'zoom sdk': siZoom,
  'pusher / websocket': siPusher,
  pusher: siPusher,
  'laravel websockets': siSocketdotio,
  firebase: siFirebase,
  'google speech': siGooglecloud,
  git: siGit,
  'rest api': siOpenapiinitiative,
  xendit: siXendit,
};

export interface Logo {
  title: string;
  path: string;
  /** Brand colour, or null when it is too dark or too light to read on both themes. */
  color: string | null;
}

function luminance(hex: string): number {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function logoFor(name: string): Logo | null {
  const icon = icons[name.toLowerCase()];
  if (!icon) {
    return null;
  }
  const lum = luminance(icon.hex);
  return { title: icon.title, path: icon.path, color: lum < 0.12 || lum > 0.85 ? null : `#${icon.hex}` };
}

/** Logos shown in the scrolling strip under the hero. */
export const marqueeNames = [
  'Laravel',
  'PHP',
  'MySQL',
  'PostgreSQL',
  'Redis',
  'React',
  'Inertia.js',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'CodeIgniter',
  'Zoom SDK',
  'Xendit',
  'Firebase',
  'Google Speech',
  'Pusher',
  'Git',
];
