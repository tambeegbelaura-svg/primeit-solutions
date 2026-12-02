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

## GitHub Pages (plain HTML + Bootstrap)
The folder `docs/` is a complete static website (HTML, CSS, Bootstrap, images) that GitHub Pages serves for free.
It is generated from the same templates and content, so it looks identical.

- Live address: `https://tambeegbelaura-svg.github.io/primeit-solutions/`
- Turn it on once: repo **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch `main` → folder `/ (root)` or `/docs` → Save**. The build writes the finished site to both places, so either choice works.
- Update the site: edit `data/content.js` (or `data/posts.json` for the blog), then run `npm install` once and `npm run build:static`, and commit the changed `docs/` folder.
- Custom domain at the root (e.g. `primeitsolutions.tech`): `BASE_PATH=/ SITE_URL=https://primeitsolutions.tech npm run build:static`, add a file `docs/CNAME` containing the domain, and set the DNS records GitHub shows under Settings → Pages.
- GitHub has no server, so on this version the contact form opens WhatsApp or the visitor's email app with the message ready to send. For emailed enquiries without opening an app, use the Node version below on a host such as Render.

## Run the Node.js version (full contact form with email notifications)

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

## Deploying on Render
1. Push this repo to GitHub (already done if you are reading this there).
2. On https://render.com choose **New → Blueprint**, connect the repo and apply `render.yaml`.
3. When prompted, fill in `SITE_URL` (your public address) and the email settings (`NOTIFY_TO`, `MAIL_FROM`, `SMTP_*`).
4. Render builds with `npm install`, starts with `npm start` and checks `/health`. Each push to `main` redeploys.

Notes for the free plan:
- The site sleeps after inactivity, so the first visit after a quiet spell is slow.
- The disk is wiped on every deploy and restart, so `data/messages.json` is not permanent. Rely on the email notifications for enquiries, or use a paid plan with a disk.
- Check Render's docs on outbound SMTP: free instances may block SMTP ports. If emails do not arrive, use a paid plan or an email provider with an HTTP API.
- To use your own domain (e.g. primeitsolutions.tech), add it under the service's Settings → Custom Domains.

GitHub Pages cannot host this app because it needs Node.js to run.
