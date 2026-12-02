import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { company, navLinks, services, training, stats, values, interests, coverFor } from './data/content.js';
import { sendContactEmails, emailConfigured } from './lib/mailer.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
const MESSAGES_FILE = path.join(__dirname, 'data', 'messages.json');
const POSTS_FILE = path.join(__dirname, 'data', 'posts.json');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.disable('x-powered-by');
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

app.use((req, res, next) => {
  Object.assign(res.locals, { company, navLinks, coverFor, fmtDate, year: new Date().getFullYear(), currentPath: req.path });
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
  if (subject.length > 120) errors.subject = 'Subject is too long.';
  return errors;
}

async function renderHome(res, extra = {}, status = 200) {
  const posts = (await readPosts()).slice(0, 3);
  res.status(status).render('index', {
    services, training, stats, values, interests, posts,
    errors: {}, values_: {}, sent: false, flash: null,
    ...extra,
  });
}

// ---- Pages ----
app.get('/', (req, res, next) => renderHome(res, { sent: req.query.sent === '1' }).catch(next));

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

// ---- Contact form (server-rendered, post/redirect/get) ----
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next) =>
    renderHome(res, { flash: { type: 'danger', text: 'Too many messages. Please try again in a few minutes.' }, values_: req.body || {} }, 429).catch(next),
});

app.post('/contact', contactLimiter, async (req, res, next) => {
  try {
    const b = req.body || {};
    if (b.website) return res.redirect(303, '/?sent=1#contact'); // honeypot: bots fill hidden fields

    const clean = (v, max) => String(v ?? '').trim().slice(0, max);
    const values_ = {
      name: clean(b.name, 100),
      email: clean(b.email, 150),
      interest: interests.includes(b.interest) ? b.interest : 'Other',
      subject: clean(b.subject, 200),
      message: clean(b.message, 5000),
    };
    const errors = validate(values_);
    if (Object.keys(errors).length) return renderHome(res, { errors, values_ }, 400);

    const entry = { id: Date.now().toString(36), ...values_, receivedAt: new Date().toISOString() };
    await saveMessage(entry);
    // The enquiry is saved first, so an email failure never loses it.
    sendContactEmails(entry).catch((e) => console.error('Email error:', e.message));
    res.redirect(303, '/?sent=1#contact');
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
