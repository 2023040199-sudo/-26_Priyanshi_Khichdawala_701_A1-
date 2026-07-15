const assert = require('assert');
const fs = require('fs');
const mailer = require('./index.js');

async function main() {
  // 1. configure() validation
  assert.throws(() => mailer.configure({}), /needs a "service"/);
  console.log('✓ configure() rejects missing service/host');

  // 2. configure() accepts every provider mentioned as a built-in service name
  ['gmail', 'outlook365', 'zoho', 'mailtrap', 'sendgrid', 'ses-us-east-1'].forEach((service) => {
    assert.doesNotThrow(() => mailer.configure({ service, user: 'me@example.com', pass: 'x' }));
  });
  console.log('✓ configure() accepts gmail, outlook365, zoho, mailtrap, sendgrid, and SES region services');

  // 3. Switch to jsonTransport for the rest of the tests (no real network needed)
  mailer.configure({ jsonTransport: true, user: 'me@example.com' });
  console.log('✓ configure() accepts test transport');

  // 4. sendMail() validation (object form)
  await assert.rejects(() => mailer.sendMail({}), /requires a "to"/);
  await assert.rejects(() => mailer.sendMail({ to: 'x@example.com' }), /requires a "subject"/);
  await assert.rejects(
    () => mailer.sendMail({ to: 'x@example.com', subject: 'hi' }),
    /requires "text" or "html"/
  );
  console.log('✓ sendMail() validates required fields (object form)');

  // 5. sendMail() object form - basic send + default "from"
  const info = await mailer.sendMail({
    to: 'friend@example.com',
    subject: 'Hello',
    text: 'Hi there!'
  });
  const parsed = JSON.parse(info.message);
  assert.strictEqual(parsed.to[0].address, 'friend@example.com');
  assert.strictEqual(parsed.subject, 'Hello');
  assert.strictEqual(parsed.from.address, 'me@example.com');
  console.log('✓ sendMail(object) works and defaults "from" correctly');

  // 6. sendMail() positional args form
  const info2 = await mailer.sendMail('positional@example.com', 'Positional subject', 'Positional body');
  const parsed2 = JSON.parse(info2.message);
  assert.strictEqual(parsed2.to[0].address, 'positional@example.com');
  assert.strictEqual(parsed2.subject, 'Positional subject');
  assert.strictEqual(parsed2.text.trim(), 'Positional body');
  console.log('✓ sendMail(to, subject, text) positional form works');

  // 7. Positional form + extra options (attachments, html)
  fs.writeFileSync('/tmp/report.txt', 'test file content');
  const info3 = await mailer.sendMail('a@example.com', 'With attachment', 'See attached', {
    attachments: ['/tmp/report.txt']
  });
  const parsed3 = JSON.parse(info3.message);
  assert.strictEqual(parsed3.attachments[0].filename, 'report.txt');
  console.log('✓ sendMail(to, subject, text, { attachments }) works');

  // 8. Multiple recipients as array
  const info4 = await mailer.sendMail({
    to: ['a@example.com', 'b@example.com'],
    subject: 'Group email',
    text: 'Hi all'
  });
  const parsed4 = JSON.parse(info4.message);
  assert.strictEqual(parsed4.to.length, 2);
  console.log('✓ sendMail() supports array of recipients');

  // 9. verify() works with jsonTransport
  const ok = await mailer.verify();
  assert.strictEqual(ok, true);
  console.log('✓ verify() resolves true for a working transport');

  // 10. Backward-compatible alias
  assert.strictEqual(typeof mailer.send, 'function');
  console.log('✓ send() alias still exported for backward compatibility');

  console.log('\nAll tests passed.');
}

main().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
