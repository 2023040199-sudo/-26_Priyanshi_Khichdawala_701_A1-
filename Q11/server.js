const mail = require('nodemailer-lite');

async function sendEmail() {
  try {
    mail.configure({
      service: 'gmail',
      user: 'priyanshikhichdawala@gmail.com',
      pass: 'adns lwon hcia ntir'
    });

    await mail.verify();

    await mail.sendMail(
      'priyanshikhichdawala@gmail.com',
      'Hello!',
      'This email was sent using nodemailer-lite.'
    );

    console.log('Email sent successfully');
  } catch (err) {
    console.error('Error:', err.message);
  }
}

sendEmail();