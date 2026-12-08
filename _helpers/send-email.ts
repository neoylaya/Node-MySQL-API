import nodemailer from 'nodemailer';
import config from '../config';

export default async function sendEmail({ to, subject, html, from = config.emailFrom }: any) {
    if (!config.smtpOptions) {
        // No SMTP configured (e.g. the public demo): log instead of failing the request.
        console.log(`[email skipped, no SMTP configured] to=${to} subject=${subject}`);
        return;
    }
    const transporter = nodemailer.createTransport(config.smtpOptions as any);
    await transporter.sendMail({ from, to, subject, html });
}