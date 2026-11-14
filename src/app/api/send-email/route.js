import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const { name, email, phone, message } = await request.json();

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    // Email to admin (you)
    const adminEmailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
            .field { margin-bottom: 20px; }
            .label { font-weight: bold; color: #7c3aed; margin-bottom: 5px; }
            .value { background: white; padding: 12px; border-left: 4px solid #7c3aed; border-radius: 4px; }
            .footer { background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 style="margin: 0;">🎉 New Contact Form Submission</h1>
            </div>
            <div class="content">
              <p style="font-size: 16px; margin-bottom: 25px;">You have received a new inquiry from your portfolio website:</p>
              
              <div class="field">
                <div class="label">Name:</div>
                <div class="value">${name}</div>
              </div>
              
              <div class="field">
                <div class="label">Email:</div>
                <div class="value">${email}</div>
              </div>
              
              ${phone ? `
              <div class="field">
                <div class="label">Phone:</div>
                <div class="value">${phone}</div>
              </div>
              ` : ''}
              
              <div class="field">
                <div class="label">Message:</div>
                <div class="value">${message}</div>
              </div>
            </div>
            <div class="footer">
              <p style="margin: 0;">This email was sent from your portfolio contact form</p>
              <p style="margin: 5px 0 0 0;">shoaibcodes.info</p>
            </div>
          </div>
        </body>
      </html>
    `;

    // Confirmation email to user
    const userEmailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
            .footer { background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; font-size: 14px; }
            .button { display: inline-block; background: #7c3aed; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            .contact-info { background: white; padding: 15px; border-left: 4px solid #7c3aed; margin: 20px 0; border-radius: 4px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 style="margin: 0;">Message Received!</h1>
            </div>
            <div class="content">
              <p style="font-size: 16px;">Hi <strong>${name}</strong>,</p>
              
              <p>Thank you for reaching out! I've received your message and will get back to you as soon as possible.</p>
              
              <div class="contact-info">
                <p style="margin: 0; color: #666; font-size: 14px;">"${message.substring(0, 100)}${message.length > 100 ? '...' : ''}"</p>
              </div>
              
              <p>I typically respond within 24-48 hours. Feel free to reach out directly at:</p>
              
              <div class="contact-info">
                <p style="margin: 5px 0; font-size: 14px;">📧 ping@shoaibcodes.info</p>
                <p style="margin: 5px 0; font-size: 14px;">📧 contact@shoaibcodes.info</p>
                <p style="margin: 5px 0; font-size: 14px;">📧 bhatshoaibmushtaq@gmail.com</p>
              </div>
              
              <p style="margin-top: 20px;">Looking forward to connecting with you!</p>
              <p style="margin: 5px 0;"><strong>Best regards,</strong></p>
              <p style="margin: 5px 0;"><strong>Shoaib Mushtaq Bhat</strong></p>
              <p style="margin: 5px 0; color: #666; font-size: 14px;">Full Stack Developer</p>
            </div>
            <div class="footer">
              <p style="margin: 0;">This is an automated confirmation email</p>
              <p style="margin: 5px 0 0 0;">shoaibcodes.info</p>
            </div>
          </div>
        </body>
      </html>
    `;

    // Send email to admin (you receive the inquiry)
    await resend.emails.send({
      from: 'Portfolio Contact <noreply@shoaibcodes.info>',
      to: [
        'bhatshoaibmushtaq@gmail.com',
        'contact@shoaibcodes.info',
        'ping@shoaibcodes.info'
      ],
      subject: `New Contact Form Submission from ${name}`,
      html: adminEmailHtml,
    });

    // Send confirmation email to user
    await resend.emails.send({
      from: 'Shoaib Codes <noreply@shoaibcodes.info>',
      to: email,
      subject: 'Thank you for reaching out!',
      html: userEmailHtml,
    });

    return NextResponse.json(
      { message: 'Emails sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending emails:', error);
    return NextResponse.json(
      { error: 'Failed to send emails', details: error.message },
      { status: 500 }
    );
  }
}
