import { writeFile } from 'node:fs/promises';
import { PROJECTS } from '../src/data/projects.js';

const BASE_URL = 'https://nexawebmali.com';
const LANGS = [
  { code: 'fr', prefix: '' },
  { code: 'en', prefix: '/en' },
  { code: 'bm', prefix: '/bm' },
  { code: 'zh-Hans', prefix: '/zh' },
  { code: 'ru', prefix: '/ru' },
];

const pages = [
  { path: '/', priority: '1.0' },
  { path: '/services', priority: '0.8' },
  { path: '/realisations', priority: '0.8' },
  { path: '/a-propos', priority: '0.7' },
  { path: '/contact', priority: '0.9' },
  { path: '/mentions-legales', priority: '0.3' },
  { path: '/confidentialite', priority: '0.3' },
  ...PROJECTS.map((project) => ({
    path: `/realisations/${project.slug}`,
    priority: '0.7',
  })),
];

function alternates(path) {
  const links = LANGS.map(({ code, prefix }) =>
    `    <xhtml:link rel="alternate" hreflang="${code}" href="${BASE_URL}${prefix}${path}"/>`
  );
  links.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}${path}"/>`
  );
  return links.join('\n');
}

const urls = pages.flatMap((page) =>
  LANGS.map(({ prefix }) => `  <url>
    <loc>${BASE_URL}${prefix}${page.path}</loc>
${alternates(page.path)}
    <priority>${page.priority}</priority>
  </url>`)
);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

await writeFile('public/sitemap.xml', sitemap, 'utf8');
console.log(`Generated sitemap with ${urls.length} localized URLs.`);
