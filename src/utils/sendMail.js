
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export const sendEmail = async ({ to, subject, html }) => {
  return transporter.sendMail({
    from: {
      name: 'Node.js Homework',
      address: process.env.SMTP_FROM,
    },
    to,
    subject,
    html,
    text: 'You requested to reset your password. Open the HTML version of this email to reset it.',
  });
};
