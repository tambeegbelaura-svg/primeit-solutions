// Generates the plain HTML + Bootstrap site into /docs (what GitHub Pages serves).
//   npm run build:static
// Custom domain at the root:  BASE_PATH=/ SITE_URL=https://primeitsolutions.tech npm run build:static
import ejs from 'ejs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  company, services, courses, whyUs, process as steps, values, faqs, interests, coverFor,
} from './data/content.js';

const root = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(root, 'docs');
const trimmed = (process.env.BASE_PATH ?? '/primeit-solutions/').replace(/^\/+|\/+$/g, '');
const BASE_URL = trimmed ? `/${trimmed}/` : '/';
const SITE = (process.env.SITE_URL || 'https://tambeegbelaura-svg.github.io/primeit-solutions').replace(/\/$/, '');

const posts = JSON.parse(await fs.readFile(path.join(root, 'data', 'posts.json'), 'utf8')).sort((a, b) => b.date.localeCompare(a.date));
const fmtDate = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const bySlug = (list, slug) => list.find((x) => x.slug === slug);
const bootcamps = courses.filter((c) => c.type === 'Bootcamp');
const crash = courses.filter((c) => c.type === 'Crash Course');

const orgLd = JSON.stringify({
  '@context': 'https://schema.org', '@type': 'Organization', name: company.name, url: SITE,
  email: company.email, telephone: company.phone,
  address: { '@type': 'PostalAddress', streetAddress: 'Molyko', addressLocality: 'Buea', addressCountry: 'CM' },
}).replace(/</g, '\\u003c');

// "/about" -> "<BASE>about/" so links work under a project sub-path and need no redirect.
function fixUrl(u) {
  let [, p, rest] = u.match(/^([^?#]*)(.*)$/);
  if (p !== '/' && !p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p += '/';
  return BASE_URL + p.slice(1) + rest;
}
const rewrite = (html) =>
  html.replace(/\b(href|src|action)="(\/[^"]*)"/g, (m, attr, u) => (u.startsWith('//') ? m : `${attr}="${fixUrl(u)}"`));

async function render(route, view, data = {}) {
  const html = await ejs.renderFile(path.join(root, 'views', `${view}.ejs`), {
    company, services, courses, coverFor, fmtDate, orgLd, isStatic: true,
    year: new Date().getFullYear(), currentPath: route,
    canonical: SITE + (route === '/' ? '/' : route + '/'),
    ...data,
  });
  return rewrite(html);
}

async function write(file, content) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, content);
}
const pageFile = (route) => (route === '/' ? path.join(OUT, 'index.html') : path.join(OUT, route, 'index.html'));

// ---- Clean output (keep a CNAME file if you added one) ----
let cname = null;
try { cname = await fs.readFile(path.join(OUT, 'CNAME'), 'utf8'); } catch { /* none */ }
await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(OUT, { recursive: true });
if (cname) await fs.writeFile(path.join(OUT, 'CNAME'), cname);
await fs.writeFile(path.join(OUT, '.nojekyll'), '');

// ---- Static assets (Bootstrap is copied in so the site needs no CDN) ----
const nm = (p) => path.join(root, 'node_modules', p);
await fs.cp(path.join(root, 'public'), OUT, { recursive: true });
await fs.mkdir(path.join(OUT, 'vendor/bootstrap/css'), { recursive: true });
await fs.mkdir(path.join(OUT, 'vendor/bootstrap/js'), { recursive: true });
await fs.copyFile(nm('bootstrap/dist/css/bootstrap.min.css'), path.join(OUT, 'vendor/bootstrap/css/bootstrap.min.css'));
await fs.copyFile(nm('bootstrap/dist/js/bootstrap.bundle.min.js'), path.join(OUT, 'vendor/bootstrap/js/bootstrap.bundle.min.js'));
await fs.mkdir(path.join(OUT, 'vendor/icons/fonts'), { recursive: true });
await fs.copyFile(nm('bootstrap-icons/font/bootstrap-icons.min.css'), path.join(OUT, 'vendor/icons/bootstrap-icons.min.css'));
for (const f of ['bootstrap-icons.woff', 'bootstrap-icons.woff2'])
  await fs.copyFile(nm('bootstrap-icons/font/fonts/' + f), path.join(OUT, 'vendor/icons/fonts', f));

// ---- Pages ----
const urls = [];
async function add(route, view, data) {
  await write(pageFile(route), await render(route, view, data));
  urls.push(route);
}

await add('/', 'index', { posts: posts.slice(0, 3), bootcamps, crash, whyUs, steps, faqs });
await add('/about', 'about', { values, whyUs });
await add('/services', 'services', { steps });
for (const s of services) await add(`/services/${s.slug}`, 'service', { service: s, steps, related: bySlug(courses, s.related) });
await add('/academy', 'academy', { bootcamps, crash, faqs });
for (const c of courses)
  await add(`/academy/${c.slug}`, 'course', { course: c, others: courses.filter((x) => x.slug !== c.slug && x.type === c.type).slice(0, 3) });
await add('/blog', 'blog', { posts, categories: [...new Set(posts.map((p) => p.category))], category: 'All' });
for (const p of posts) await add(`/blog/${p.slug}`, 'post', { post: p });
await add('/contact', 'contact', { interests, faqs, errors: {}, form: {}, sent: false, flash: null });
await write(path.join(OUT, '404.html'), await render('/404', '404'));

// ---- SEO files ----
await write(path.join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((r) => `  <url><loc>${SITE}${r === '/' ? '/' : r + '/'}</loc></url>`).join('\n') + '\n</urlset>\n');
await write(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);

// ---- Mirror to the repo root so GitHub Pages works with either "/ (root)" or "/docs" ----
// Only these generated names are touched; source files (views, data, server.js ...) are left alone.
if (process.env.PUBLISH_ROOT !== '0') {
  const generated = ['index.html', '404.html', 'robots.txt', 'sitemap.xml', '.nojekyll', 'favicon.svg',
    'css', 'img', 'js', 'vendor', 'about', 'academy', 'blog', 'contact', 'services'];
  for (const name of generated) {
    await fs.rm(path.join(root, name), { recursive: true, force: true });
    await fs.cp(path.join(OUT, name), path.join(root, name), { recursive: true });
  }
}

console.log(`Built ${urls.length + 1} pages into docs/ (base path "${BASE_URL}", site ${SITE})`);
