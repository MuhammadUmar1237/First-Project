/* global process */
import nodemailer from 'nodemailer';

export default async ({ req, res, log, error }) => {
  try {
    const rawBody = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const { name, email, message } = rawBody;

    if (!name || !email || !message) {
      return res.json({ ok: false, error: 'Name, email, and message are required.' }, 400);
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.RECEIVER_EMAIL || 'umarprogrammer24@gmail.com',
      replyTo: email,
      subject: `New Portfolio Inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
          <h2>New Portfolio Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap; background: #f5f5f5; padding: 12px; border-radius: 8px;">${message}</p>
        </div>
      `,
    });

    log(`Contact email sent from ${email}`);
    return res.json({ ok: true, message: 'Email delivered successfully.' }, 200);
  } catch (err) {
    error(`Contact email error: ${err.message}`);
    return res.json({ ok: false, error: 'Failed to send email.' }, 500);
  }
};
