# PrimeIt Solutions Website (Node.js + Bootstrap)

Server-rendered site built with **Node.js, Express, EJS and Bootstrap 5**.
Software, hardware and networking services, PrimeIt Academy (bootcamps and crash courses),
a blog, a contact form with email notifications and a WhatsApp button.

```
server.js            Express app: pages, blog, contact form
views/               EJS templates (index, blog, post, 404, 500, partials/)
public/css/site.css  Theme on top of Bootstrap
public/img/          Illustrations (SVG)
data/content.js      <- edit company info, services, courses, WhatsApp number
data/posts.json      <- blog posts live here
lib/mailer.js        Email notifications (nodemailer)
```

## Run

```bash
npm install
cp .env.example .env
npm run dev        # http://localhost:3000  (auto-restarts on changes)
npm start          # production
```

Bootstrap is installed from npm and served locally from `/vendor/bootstrap`, so no CDN is needed.

## Customise
- Company details, services, courses, WhatsApp number: `data/content.js` (WhatsApp: international format, digits only).
- Blog: add an object to `data/posts.json`. Start a paragraph with `## ` for a heading. Reload the page, no rebuild.
- Colours: the `[data-bs-theme='dark']` block at the top of `public/css/site.css`.

## Email notifications
Each enquiry emails your team (`NOTIFY_TO`) and sends the visitor a confirmation. Fill in the `SMTP_*` values in `.env`
(for Gmail use an App Password). Without them, emails are only logged. Enquiries are always saved to
`data/messages.json` first, so a mail failure never loses a message.

## Deploying
This app needs Node.js to run, so it can't be hosted on GitHub Pages (static files only).
Use a Node host such as Render, Railway or a VPS: build command `npm install`, start command `npm start`.
