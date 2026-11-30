import nodemailer from 'nodemailer';
import { env } from '../../env';

interface EmailData {
  email: string;
  subject: string;
  text?: string;
  html?: string;
  headers?: any;
  cc?: any;
  bcc?: any;
  content?: Buffer;
  filename?: string;
}

export class EmailService {
  static async sendEmail(data: EmailData) {
    return new Promise(async (resolve, reject) => {
      let transporter = nodemailer.createTransport({
        // @ts-ignore
        host: env.smtpHost,
        port: env.smtpPort,
        // pool: true,
        service: 'gmail',
        secure: false,
        tls: {
          rejectUnauthorized: false,
        },
        auth: {
        user: env.smtpUser,
        pass: env.smtpPassword,
        },
        logger: false,
        skipVerify: true,
      });

      transporter.sendMail(
        {
          from: env.fromAddress,
          to: data.email,
          cc: env.smtpCC,
          bcc: env.smtpBCC,
          subject: data.subject,
          text: data.text,
          html: data.html,
          headers: data.headers,
        },
        (err, info) => {
          if (err) return reject(err);
          resolve(info.response);
        }
      );
    });
  }
}
