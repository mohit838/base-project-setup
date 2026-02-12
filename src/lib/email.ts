import nodemailer from "nodemailer";

import { env } from "../config/env.js";
import { getEmailTemplate } from "../utils/emailTemplate.js";

export const mailer = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS
  }
});

export async function sendInviteEmail(to: string, inviteLink: string) {
  const content = `
    <p>You have been invited to join the <strong>Project Inventory</strong> management system.</p>
    <p>Please click the button below to complete your registration. This link is valid for <strong>24 hours</strong>.</p>
    <p>If you did not expect this invitation, you can safely ignore this email.</p>
  `;

  await mailer.sendMail({
    from: env.SMTP_FROM,
    to,
    subject: "Invitation to Project Inventory",
    text: `You have been invited. Complete your registration here: ${inviteLink}`,
    html: getEmailTemplate(content, "Complete Registration", inviteLink)
  });
}
