/**
 * Vercel Serverless Function for Contact Form Submission.
 * Keeps all credentials strictly in server-side environment variables.
 *
 * Configure in Vercel Project Settings -> Environment Variables:
 * - RESEND_API_KEY: Your Resend API key (https://resend.com)
 * - CONTACT_TO_EMAIL: Recipient email (defaults to ajaytrpx@gmail.com)
 * - CONTACT_FROM_EMAIL: Verified sender (defaults to "Portfolio Contact <onboarding@resend.dev>")
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON payload.' });
    }
  }

  const { name = '', email = '', message = '', _gotcha = '' } = body || {};

  // Silently accept spam bots that fill the hidden honeypot
  if (String(_gotcha).trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const cleanMessage = String(message).trim();

  if (!cleanName || cleanName.length < 2 || cleanName.length > 120) {
    return res.status(400).json({ error: 'Please provide your full name (2–120 characters).' });
  }

  if (!EMAIL_REGEX.test(cleanEmail) || cleanEmail.length > 160) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  if (!cleanMessage || cleanMessage.length < 10 || cleanMessage.length > 3000) {
    return res.status(400).json({ error: 'Please enter a message (10–3000 characters).' });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return res.status(503).json({
      error:
        'Email delivery service is not configured on the server yet. Please email ajaytrpx@gmail.com directly.',
    });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'ajaytrpx@gmail.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: cleanEmail,
        subject: `Portfolio Inquiry from ${cleanName}`,
        text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`,
      }),
    });

    if (!resendResponse.ok) {
      return res.status(502).json({
        error: 'Failed to deliver message via email provider. Please try emailing ajaytrpx@gmail.com directly.',
      });
    }

    return res.status(200).json({ ok: true, message: 'Message sent successfully.' });
  } catch {
    return res.status(502).json({
      error: 'Unable to reach email service right now. Please try emailing ajaytrpx@gmail.com directly.',
    });
  }
}
