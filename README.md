# PrimeIt Solutions Website (Node.js + Bootstrap)

Server-rendered site built with **Node.js, Express, EJS and Bootstrap 5**.
Software, hardware and networking services, PrimeIt Academy (bootcamps and crash courses),
a blog, a contact form with email notifications and a WhatsApp button.

```
server.js            Express app: all pages, blog, contact form, sitemap
views/               EJS templates (home, about, services, service, academy, course, blog, post, contact)
views/partials/      navbar, footer, cards, FAQ, steps, call-to-action banner
public/css/site.css  Theme on top of Bootstrap
public/img/          Illustrations (SVG)
data/content.js      <- ALL page text: company info, services, courses, FAQs
data/posts.json      <- blog posts live here
lib/mailer.js        Email notifications (nodemailer)
```

## Pages
`/` Home · `/about` · `/services` and `/services/software|hardware|networking` · `/academy` and one page per bootcamp and crash course (`/academy/<slug>`) · `/blog` and `/blog/<slug>` · `/contact` · `/sitemap.xml` · `/robots.txt`

## Run

```bash
npm install
cp .env.example .env
npm run dev        # http://localhost:3000  (auto-restarts on changes)
npm start          # production
```

Bootstrap is installed from npm and served locally from `/vendor/bootstrap`, so no CDN is needed.

## Customise
- Company details, services, courses, FAQs, WhatsApp number: `data/content.js` (WhatsApp: international format, digits only). Add a service or course by adding an object to its list; its page is created automatically.
- Set `SITE_URL` in `.env` (e.g. `https://primeitsolutions.tech`) so the sitemap and canonical links use your real domain.
- Blog: add an object to `data/posts.json`. Start a paragraph with `## ` for a heading. Reload the page, no rebuild.
- Colours: the `[data-bs-theme='dark']` block at the top of `public/css/site.css`.

## Email notifications
Each enquiry emails your team (`NOTIFY_TO`) and sends the visitor a confirmation. Fill in the `SMTP_*` values in `.env`
(for Gmail use an App Password). Without them, emails are only logged. Enquiries are always saved to
`data/messages.json` first, so a mail failure never loses a message.

## Deploying
This app needs Node.js to run, so it can't be hosted on GitHub Pages (static files only).
Use a Node host such as Render, Railway or a VPS: build command `npm install`, start command `npm start`.
