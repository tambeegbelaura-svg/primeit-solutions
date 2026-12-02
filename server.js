import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import {
  company, services, courses, whyUs, process as steps, values, faqs, interests, coverFor,
} from './data/content.js';
import { sendContactEmails, emailConfigured } from './lib/mailer.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
const MESSAGES_FILE = path.join(__dirname, 'data', 'messages.json');
const POSTS_FILE = path.join(__dirname, 'data', 'posts.json');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.disable('x-powered-by');
// Behind a hosting proxy (Render): trust it so rate limiting sees each visitor's real IP and https URLs work.
if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1);
app.use(helmet());
app.use(express.urlencoded({ extended: false, limit: '50kb' }));

// ---- Static files: our assets + Bootstrap served straight from node_modules ----
const nm = (p) => path.join(__dirname, 'node_modules', p);
app.use('/vendor/bootstrap', express.static(nm('bootstrap/dist')));
app.use('/vendor/icons', express.static(nm('bootstrap-icons/font')));
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '1h' }));

// ---- Values available in every view ----
const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const baseUrl = (req) => (process.env.SITE_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');

app.use((req, res, next) => {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    url: baseUrl(req),
    email: company.email,
    telephone: company.phone,
    address: { '@type': 'PostalAddress', streetAddress: 'Molyko', addressLocality: 'Buea', addressCountry: 'CM' },
  };
  Object.assign(res.locals, {
    company, services, courses, coverFor, fmtDate,
    year: new Date().getFullYear(),
    currentPath: req.path,
    canonical: baseUrl(req) + req.path,
    orgLd: JSON.stringify(ld).replace(/</g, '\\u003c'),
  });
  next();
});

// ---- Data helpers ----
async function readPosts() {
  const posts = JSON.parse(await fs.readFile(POSTS_FILE, 'utf8'));
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

async function saveMessage(entry) {
  await fs.mkdir(path.dirname(MESSAGES_FILE), { recursive: true });
  let all = [];
  try { all = JSON.parse(await fs.readFile(MESSAGES_FILE, 'utf8')); } catch { /* first message */ }
  all.push(entry);
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(all, null, 2));
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validate({ name, email, subject, message }) {
  const errors = {};
  if (name.length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
  if (message.length < 10) errors.message = 'Message must be at least 10 characters.';
  if (subject.length > 120) errors.subject = 'Subject is too long (120 characters max).';
  return errors;
}

const bySlug = (list, slug) => list.find((x) => x.slug === slug);

// ---- Pages ----
app.get('/', async (_req, res, next) => {
  try {
    res.render('index', {
      posts: (await readPosts()).slice(0, 3),
      bootcamps: courses.filter((c) => c.type === 'Bootcamp'),
      crash: courses.filter((c) => c.type === 'Crash Course'),
      whyUs, steps, faqs,
    });
  } catch (e) { next(e); }
});

app.get('/about', (_req, res) => res.render('about', { values, whyUs }));

app.get('/services', (_req, res) => res.render('services', { steps }));

app.get('/services/:slug', (req, res, next) => {
  const service = bySlug(services, req.params.slug);
  if (!service) return next();
  res.render('service', { service, steps, related: bySlug(courses, service.related) });
});

app.get('/academy', (_req, res) =>
  res.render('academy', {
    bootcamps: courses.filter((c) => c.type === 'Bootcamp'),
    crash: courses.filter((c) => c.type === 'Crash Course'),
    faqs,
  }));

app.get('/academy/:slug', (req, res, next) => {
  const course = bySlug(courses, req.params.slug);
  if (!course) return next();
  res.render('course', { course, others: courses.filter((c) => c.slug !== course.slug && c.type === course.type).slice(0, 3) });
});

app.get('/blog', async (req, res, next) => {
  try {
    const all = await readPosts();
    const categories = [...new Set(all.map((p) => p.category))];
    const category = categories.includes(req.query.category) ? req.query.category : 'All';
    const posts = category === 'All' ? all : all.filter((p) => p.category === category);
    res.render('blog', { posts, categories, category });
  } catch (e) { next(e); }
});

app.get('/blog/:slug', async (req, res, next) => {
  try {
    const post = (await readPosts()).find((p) => p.slug === req.params.slug);
    if (!post) return next();
    res.render('post', { post });
  } catch (e) { next(e); }
});

// ---- Contact (server-rendered, post/redirect/get) ----
function renderContact(res, extra = {}, status = 200) {
  res.status(status).render('contact', {
    interests, faqs, errors: {}, form: {}, sent: false, flash: null, ...extra,
  });
}

app.get('/contact', (req, res) => {
  // Course and service pages link here with the form pre-filled.
  const form = {
    interest: interests.includes(req.query.interest) ? req.query.interest : '',
    subject: String(req.query.subject || '').slice(0, 120),
  };
  renderContact(res, { sent: req.query.sent === '1', form });
});

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) =>
    renderContact(res, { flash: { type: 'danger', text: 'Too many messages. Please try again in a few minutes.' }, form: req.body || {} }, 429),
});

app.post('/contact', contactLimiter, async (req, res, next) => {
  try {
    const b = req.body || {};
    if (b.website) return res.redirect(303, '/contact?sent=1'); // honeypot: bots fill hidden fields

    const clean = (v, max) => String(v ?? '').trim().slice(0, max);
    const form = {
      name: clean(b.name, 100),
      email: clean(b.email, 150),
      interest: interests.includes(b.interest) ? b.interest : 'Other',
      subject: clean(b.subject, 200),
      message: clean(b.message, 5000),
    };
    const errors = validate(form);
    if (Object.keys(errors).length) return renderContact(res, { errors, form }, 400);

    const entry = { id: Date.now().toString(36), ...form, receivedAt: new Date().toISOString() };
    await saveMessage(entry);
    // The enquiry is saved first, so an email failure never loses it.
    sendContactEmails(entry).catch((e) => console.error('Email error:', e.message));
    res.redirect(303, '/contact?sent=1');
  } catch (e) { next(e); }
});

// ---- SEO + health ----
app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${baseUrl(req)}/sitemap.xml\n`);
});

app.get('/sitemap.xml', async (req, res, next) => {
  try {
    const posts = await readPosts();
    const paths = [
      '/', '/about', '/services', '/academy', '/blog', '/contact',
      ...services.map((s) => `/services/${s.slug}`),
      ...courses.map((c) => `/academy/${c.slug}`),
      ...posts.map((p) => `/blog/${p.slug}`),
    ];
    const base = baseUrl(req);
    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      paths.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n') + '\n</urlset>\n',
    );
  } catch (e) { next(e); }
});

app.get('/health', (_req, res) => res.json({ ok: true }));

// ---- 404 + errors ----
app.use((_req, res) => res.status(404).render('404'));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).render('500');
});

app.listen(PORT, () => {
  console.log(`PrimeIt site running on http://localhost:${PORT}`);
  console.log(emailConfigured ? 'Email: SMTP enabled' : 'Email: SMTP not configured (emails are logged only)');
});
