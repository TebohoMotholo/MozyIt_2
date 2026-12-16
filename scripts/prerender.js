// Turns the built app into one real HTML file per page, so that Google,
// WhatsApp and Facebook can read each page without running JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { business, notFound, pages, render } from '../.ssr/entry-server.js';

// Netlify sets URL to the site's main address, including a custom domain.
const site = (process.env.URL || 'https://mozyit.netlify.app').replace(/\/$/, '');
const template = await readFile('build/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: business.name,
  legalName: business.legalName,
  url: site,
  logo: `${site}/icon-512.png`,
  image: `${site}/images/share.png`,
  telephone: business.phoneIntl,
  email: business.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Mandela Park',
    addressLocality: 'Phuthaditjhaba',
    addressRegion: 'Free State',
    addressCountry: 'ZA',
  },
  sameAs: [business.facebook],
};

const head = (path, page) => [
  `<title>${esc(page.title)}</title>`,
  `<meta name="description" content="${esc(page.description)}" />`,
  ...(page === notFound
    ? ['<meta name="robots" content="noindex" />']
    : [
        `<link rel="canonical" href="${site}${path}" />`,
        '<meta property="og:type" content="website" />',
        '<meta property="og:site_name" content="Mozy IT" />',
        `<meta property="og:title" content="${esc(page.title)}" />`,
        `<meta property="og:description" content="${esc(page.description)}" />`,
        `<meta property="og:url" content="${site}${path}" />`,
        `<meta property="og:image" content="${site}/images/share.png" />`,
        '<meta property="og:image:width" content="1200" />',
        '<meta property="og:image:height" content="630" />',
        '<meta name="twitter:card" content="summary_large_image" />',
      ]),
  ...(path === '/' ? [`<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`] : []),
].join('\n    ');

const write = (file, path, page) =>
  writeFile(
    `build/${file}`,
    template.replace('<!--head-->', () => head(path, page)).replace('<!--app-->', () => render(path)),
  );

for (const [path, page] of Object.entries(pages)) {
  await write(path === '/' ? 'index.html' : `${path.slice(1)}.html`, path, page);
}
await write('404.html', '/404', notFound);

const urls = Object.keys(pages).map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n');
await writeFile(
  'build/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
await writeFile('build/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
await rm('.ssr', { recursive: true });
console.log(`Wrote ${Object.keys(pages).length + 1} pages for ${site}`);
