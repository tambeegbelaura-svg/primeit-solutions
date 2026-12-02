import nodemailer from 'nodemailer';

const {
  SMTP_HOST,
  SMTP_PORT = '587',
  SMTP_USER,
  SMTP_PASS,
  MAIL_FROM = 'PrimeIt Solutions <no-reply@primeitsolutions.tech>',
  NOTIFY_TO,
} = process.env;

export const emailConfigured = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS && NOTIFY_TO);

// Without SMTP settings, build the real message but only log it (safe for local dev).
const transporter = emailConfigured
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  : nodemailer.createTransport({ jsonTransport: true });

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

async function send(mail) {
  const info = await transporter.sendMail({ from: MAIL_FROM, ...mail });
  if (!emailConfigured) console.log(`[mail:dev] would send "${mail.subject}" to ${mail.to}`);
  return info;
}

/** Notify the PrimeIt team + send the visitor an automatic confirmation. */
export async function sendContactEmails(entry) {
  const { name, email, interest, subject, message } = entry;
  const results = await Promise.allSettled([
    send({
      to: NOTIFY_TO || 'dev@primeitsolutions.tech',
      replyTo: email,
      subject: `New enquiry (${interest || 'General'}): ${subject || name}`,
      text: `From: ${name} <${email}>\nInterested in: ${interest || 'General'}\n\n${message}`,
      html: `<h2>New website enquiry</h2>
        <p><b>From:</b> ${esc(name)} &lt;${esc(email)}&gt;<br/>
        <b>Interested in:</b> ${esc(interest || 'General')}<br/>
        <b>Subject:</b> ${esc(subject || '-')}</p>
        <p style="white-space:pre-wrap">${esc(message)}</p>`,
    }),
    send({
      to: email,
      subject: 'We received your message - PrimeIt Solutions',
      text: `Hi ${name},\n\nThanks for contacting PrimeIt Solutions. We have received your message and will reply within one business day.\n\nPrimeIt Solutions`,
      html: `<p>Hi ${esc(name)},</p>
        <p>Thanks for contacting <b>PrimeIt Solutions</b>. We have received your message and will reply within one business day.</p>
        <p>- The PrimeIt Team</p>`,
    }),
  ]);
  results.forEach((r) => r.status === 'rejected' && console.error('Email failed:', r.reason?.message));
  return results.every((r) => r.status === 'fulfilled');
}
