import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

interface MailOptions {
  to: string;
  subject: string;
  message: string;
  title?: string;
  buttonText?: string;
  buttonUrl?: string;
}

export const sendEmail = async ({ to, subject, message, title, buttonText, buttonUrl }: MailOptions) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4; }
            .container { max-width: 600px; margin: 20px auto; background: #ffffff; border: 1px solid #e0e0e0; border-radius: 0; overflow: hidden; }
            .header { background-color: #003366; color: white; padding: 30px; text-align: center; }
            .header img { height: 60px; margin-bottom: 10px; }
            .header h1 { margin: 0; font-size: 20px; text-transform: uppercase; letter-spacing: 2px; }
            .content { padding: 40px; color: #333333; line-height: 1.6; }
            .content h2 { color: #003366; margin-top: 0; }
            .footer { background-color: #f9f9f9; padding: 20px; text-align: center; color: #777777; font-size: 12px; border-top: 1px solid #eeeeee; }
            .button { display: inline-block; padding: 12px 24px; background-color: #003366; color: white; text-decoration: none; font-weight: bold; margin-top: 20px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <img src="https://res.cloudinary.com/dsqqrpzfl/image/upload/v1770199908/1769454781522_pgepvr.png" alt="HSGA Logo">
                <h1>Hindustan Scouts and Guides Association</h1>
                <p style="margin: 5px 0 0; font-size: 10px; opacity: 0.8; font-weight: bold; letter-spacing: 1px;">STATE HEADQUARTERS, TELANGANA</p>
            </div>
            <div class="content">
                ${title ? `<h2>${title}</h2>` : ''}
                <p>${message.replace(/\n/g, '<br>')}</p>
                ${buttonText && buttonUrl ? `<a href="${buttonUrl}" class="button">${buttonText}</a>` : ''}
            </div>
            <div class="footer">
                <p>© 2025-2026 Hindustan Scouts and Guides Association Telangana. All Rights Reserved.</p>
                <p>This is an official communication from the State Headquarters.</p>
            </div>
        </div>
    </body>
    </html>
  `;

  return transporter.sendMail({
    from: `"HSGA Telangana" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  });
};
