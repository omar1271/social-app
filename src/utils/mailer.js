import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();


const transporter = nodemailer.createTransport({
host: process.env.SMTP_HOST,
port: Number(process.env.SMTP_PORT || 587),
secure: false,
auth: {
user: process.env.SMTP_USER,
pass: process.env.SMTP_PASS
}
});


export async function sendMail({ to, subject, html, text }) {
await transporter.sendMail({ from: process.env.SMTP_USER, to, subject, html, text });
}


export async function sendTagsEmail(usersEmails, tags = []) {
// Example: send email to users containing posts matching tags.
const subject = `New posts for tags: ${tags.join(', ')}`;
const html = `<p>There are new posts with tags: ${tags.join(', ')}</p>`;
await Promise.all(usersEmails.map(email => sendMail({ to: email, subject, html })));
}