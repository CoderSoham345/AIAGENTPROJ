import type { Request, Response } from 'express';
import { Resend } from 'resend';

export default async function handler(req: Request, res: Response) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(200).json({ status: 'Healthy', endpoint: '/api/contact' });
  }

  console.log('[Vercel Contact API] Incoming request received:', {
    method: req.method,
    headers: req.headers['content-type'],
  });

  try {
    const { name, email, subject, message } = req.body || {};

    if (!name || typeof name !== 'string' || !name.trim()) {
      console.warn('[Vercel Contact API] Missing Full Name.');
      return res.status(400).json({ success: false, error: 'Full Name is required.' });
    }

    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      console.warn('[Vercel Contact API] Invalid Email:', email);
      return res.status(400).json({ success: false, error: 'A valid Email Address is required.' });
    }

    if (!message || typeof message !== 'string' || !message.trim()) {
      console.warn('[Vercel Contact API] Missing message body.');
      return res.status(400).json({ success: false, error: 'Message body cannot be empty.' });
    }

    const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL || 'sohamgonbhare13@gmail.com';
    const emailSubject = subject?.trim()
      ? `[Portfolio Contact] ${subject.trim()}`
      : `[Portfolio Contact] New Enquiry from ${name.trim()}`;
    const timestamp = new Date().toISOString();
    const formattedDate = new Date().toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'medium' });

    console.log('[Vercel Contact API] Preparing email:', {
      from: name.trim(),
      email: email.trim(),
      to: recipientEmail,
      subject: emailSubject,
    });

    const plainTextBody = `
New Portfolio Contact Enquiry

Name: ${name.trim()}
Email: ${email.trim()}
Subject: ${subject?.trim() || 'N/A'}

Message:
----------------------------------------
${message.trim()}
----------------------------------------

Submitted On: ${formattedDate} (${timestamp})
`;

    const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #0f172a; color: #f8fafc; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background: #1e293b; border-radius: 16px; border: 1px solid #334155; padding: 32px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); }
    .header { border-bottom: 1px solid #334155; padding-bottom: 16px; margin-bottom: 24px; }
    .title { color: #38bdf8; font-size: 20px; font-weight: 700; margin: 0 0 8px 0; }
    .subtitle { color: #94a3b8; font-size: 13px; margin: 0; }
    .field-label { color: #64748b; font-size: 11px; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px; margin-top: 16px; }
    .field-value { color: #f1f5f9; font-size: 14px; font-weight: 500; margin-top: 4px; }
    .message-box { background: #0f172a; border: 1px solid #334155; border-radius: 12px; padding: 16px; margin-top: 8px; color: #e2e8f0; font-size: 14px; line-height: 1.6; whitespace-pre-wrap; }
    .footer { font-size: 11px; color: #64748b; text-align: center; margin-top: 32px; border-top: 1px solid #334155; padding-top: 16px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2 class="title">New Portfolio Enquiry</h2>
      <p class="subtitle">Direct visitor message received via Soham's Portfolio</p>
    </div>
    
    <div class="field-label">Sender Name</div>
    <div class="field-value">${name.trim()}</div>

    <div class="field-label">Sender Email</div>
    <div class="field-value"><a href="mailto:${email.trim()}" style="color: #38bdf8;">${email.trim()}</a></div>

    <div class="field-label">Subject</div>
    <div class="field-value">${subject?.trim() || 'General Inquiry'}</div>

    <div class="field-label">Message Content</div>
    <div class="message-box">${message.trim().replace(/\n/g, '<br/>')}</div>

    <div class="footer">
      Sent on ${formattedDate} • Recipient: ${recipientEmail}
    </div>
  </div>
</body>
</html>
`;

    const resendApiKey = process.env.RESEND_API_KEY;

    if (resendApiKey) {
      console.log('[Vercel Contact API] Initializing Resend SDK...');
      const resend = new Resend(resendApiKey);

      const sendResponse = await resend.emails.send({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [recipientEmail],
        replyTo: email.trim(),
        subject: emailSubject,
        html: htmlBody,
        text: plainTextBody,
      });

      if (sendResponse.error) {
        console.error('[Vercel Contact API Resend Error]', sendResponse.error);
      } else {
        console.log('[Vercel Contact API Resend Success] Email sent via Resend SDK! ID:', sendResponse.data?.id);
      }
    } else {
      console.warn('[Vercel Contact API Warning] RESEND_API_KEY environment variable is not defined.');
    }

    return res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been sent successfully.',
      recipient: recipientEmail,
      timestamp,
    });
  } catch (err: any) {
    console.error('[Vercel Contact API Exception]', err);
    return res.status(500).json({
      success: false,
      error: 'Failed to process contact message.',
    });
  }
}
