const nodemailer = require('nodemailer');

let transporter = null;
let defaultFrom = null;

/**
 * Configure how emails will be sent. Call this once before send().
 *
 * Common cases:
 *   configure({ service: 'gmail', user: 'you@gmail.com', pass: 'app-password' })
 *   configure({ host: 'smtp.mailtrap.io', port: 587, user: '...', pass: '...' })
 *
 * Advanced/testing (passthrough to nodemailer):
 *   configure({ jsonTransport: true })
 *
 * @param {object} options
 */
function configure(options = {}) {
  const { user, pass, service, host, port, secure, from, ...advanced } = options;

  const transportConfig = { ...advanced };

  if (service) {
    transportConfig.service = service;
  } else if (host) {
    transportConfig.host = host;
    transportConfig.port = port || 587;
    transportConfig.secure = secure !== undefined ? secure : transportConfig.port === 465;
  }

  const hasTestTransport = advanced.jsonTransport || advanced.streamTransport || advanced.sendmail;

  if (!service && !host && !hasTestTransport) {
    throw new Error(
      'configure() needs a "service" (e.g. "gmail") or a "host" so it knows where to send email from.'
    );
  }

  if (user || pass) {
    transportConfig.auth = { user, pass };
  }

  transporter = nodemailer.createTransport(transportConfig);
  defaultFrom = from || user;
}

/**
 * Translate common SMTP/nodemailer errors into beginner-friendly messages.
 * Falls back to the original error if it's not one we recognize.
 */
function translateError(err) {
  const code = err.code || '';
  const message = err.message || '';

  if (code === 'EAUTH' || message.includes('Username and Password not accepted')) {
    return new Error(
      'Authentication failed. If you\'re using Gmail, your regular password won\'t work anymore - ' +
      'you need an "App Password" instead. Generate one at ' +
      'https://myaccount.google.com/apppasswords (requires 2-Step Verification to be turned on first).'
    );
  }

  if (code === 'ECONNECTION' || code === 'ETIMEDOUT') {
    return new Error(
      'Could not connect to the mail server. Check your "host"/"port" settings and your internet connection.'
    );
  }

  if (code === 'EDNS' || message.includes('ENOTFOUND')) {
    return new Error('Mail server not found. Double check the "host" value you passed to configure().');
  }

  if (code === 'EENVELOPE') {
    return new Error('Invalid sender or recipient address. Check the "to" and "from" fields.');
  }

  return err;
}

/**
 * Send an email. Requires configure() to have been called first.
 *
 * Two calling styles are supported:
 *   sendMail('friend@example.com', 'Hello', 'Hi there!')
 *   sendMail({ to, subject, text, html, cc, bcc, attachments, from })
 *
 * @param {string|object} toOrOptions - recipient email, or a full options object
 * @param {string} [subject]
 * @param {string} [text]
 * @param {object} [extra] - additional fields (html, cc, bcc, attachments, from) when using positional args
 * @returns {Promise<object>} nodemailer's send info (or JSON preview in test mode)
 */
async function sendMail(toOrOptions, subject, text, extra = {}) {
  const options =
    typeof toOrOptions === 'string'
      ? { to: toOrOptions, subject, text, ...extra }
      : toOrOptions || {};

  if (!transporter) {
    throw new Error(
      'Call configure() before sendMail(). Example: ' +
      'mail.configure({ service: "gmail", user: "you@gmail.com", pass: "your-app-password" })'
    );
  }

  const { to, subject: subj, text: body, html, attachments, from, cc, bcc } = options;

  if (!to) throw new Error('sendMail() requires a "to" field.');
  if (!subj) throw new Error('sendMail() requires a "subject" field.');
  if (!body && !html) throw new Error('sendMail() requires "text" or "html" body content.');

  const mailOptions = {
    from: from || defaultFrom,
    to: Array.isArray(to) ? to.join(', ') : to,
    subject: subj,
    text: body,
    html
  };

  if (cc) mailOptions.cc = Array.isArray(cc) ? cc.join(', ') : cc;
  if (bcc) mailOptions.bcc = Array.isArray(bcc) ? bcc.join(', ') : bcc;

  if (attachments) {
    mailOptions.attachments = attachments.map((att) => {
      if (typeof att === 'string') {
        return { filename: att.split('/').pop(), path: att };
      }
      return att; // already in nodemailer's { filename, path/content } format
    });
  }

  try {
    return await transporter.sendMail(mailOptions);
  } catch (err) {
    throw translateError(err);
  }
}

/**
 * Check that the current configuration can actually connect and
 * authenticate, without sending an email. Useful for catching
 * config mistakes early with a friendly error message.
 * @returns {Promise<boolean>}
 */
async function verify() {
  if (!transporter) {
    throw new Error('Call configure() before verify().');
  }
  try {
    await transporter.verify();
    return true;
  } catch (err) {
    throw translateError(err);
  }
}

module.exports = { configure, sendMail, send: sendMail, verify };
