const mail = require('./index.js');

mail.configure({
  service: 'gmail',
  user: process.env.EMAIL_USER,
  pass: process.env.EMAIL_PASS // https://myaccount.google.com/apppasswords
});

async function main() {
  try {
    await mail.verify();
    console.log('Connected successfully.');

    // Short form: sendMail(to, subject, text)
    await mail.sendMail('friend@example.com', 'Hello from simple-mail', 'This is a plain text email.');

    // Full form: sendMail({ to, subject, text, html, attachments, ... })
    await mail.sendMail({
      to: 'friend@example.com',
      subject: 'Hello (HTML version)',
      text: 'Fallback plain text.',
      html: '<h1>Hello!</h1><p>This is an HTML email.</p>'
    });

    console.log('Emails sent!');
  } catch (err) {
    console.error('Something went wrong:', err.message);
  }
}

main();
