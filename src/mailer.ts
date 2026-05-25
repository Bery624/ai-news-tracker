import nodemailer from 'nodemailer';
import { DailyReport } from './types';

export async function sendReport(docBuffer: Buffer, report: DailyReport): Promise<void> {
  const { GMAIL_USER, GMAIL_APP_PASSWORD, RECIPIENT_EMAIL } = process.env;

  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    throw new Error('GMAIL_USER or GMAIL_APP_PASSWORD not set.');
  }

  const recipient = RECIPIENT_EMAIL ?? GMAIL_USER;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  });

  const dateLabel = report.date.toLocaleDateString('he-IL', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  const filename = `AI_News_${report.date.toISOString().slice(0, 10)}.docx`;

  await transporter.sendMail({
    from: `"AI News Bot" <${GMAIL_USER}>`,
    to: recipient,
    subject: `📰 סיכום חדשות AI — ${dateLabel}`,
    html: `
      <div dir="rtl" style="font-family: Arial, sans-serif; font-size: 15px; color: #333;">
        <h2 style="color: #1F4E79;">סיכום חדשות AI</h2>
        <p>${dateLabel}</p>
        <p>מצורף קובץ Word עם סיכום החדשות המלא מה-24 שעות האחרונות.</p>
        <hr/>
        <p style="color: #555; font-size: 13px;">נשלח אוטומטית על-ידי AI News Bot</p>
      </div>
    `,
    attachments: [
      {
        filename,
        content: docBuffer,
        contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      },
    ],
  });

  console.log(`Email sent to ${recipient} with attachment ${filename}`);
}
