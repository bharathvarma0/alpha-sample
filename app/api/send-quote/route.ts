import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, service, referral } = body;

    // Validate required fields
    if (!name || !email || !phone || !service || !referral) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Get SMTP configuration from environment variables
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpEmail = process.env.SMTP_EMAIL;
    const smtpPassword = process.env.SMTP_PASSWORD;

    // Validate environment variables
    if (!smtpHost || !smtpPort || !smtpEmail || !smtpPassword) {
      console.error("Missing SMTP configuration");
      return NextResponse.json(
        { error: "Email service configuration error. Please contact support." },
        { status: 500 }
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: parseInt(smtpPort, 10),
      secure: parseInt(smtpPort, 10) === 465, // true for 465, false for other ports
      auth: {
        user: smtpEmail,
        pass: smtpPassword,
      },
    });

    // Verify transporter configuration
    try {
      await transporter.verify();
    } catch (error) {
      console.error("SMTP verification failed:", error);
      return NextResponse.json(
        { error: "Email service configuration error. Please contact support." },
        { status: 500 }
      );
    }

    // Format timestamp
    const timestamp = new Date().toLocaleString("en-US", {
      timeZone: "Asia/Kolkata",
      dateStyle: "full",
      timeStyle: "long",
    });

    // Email content
    const mailOptions = {
      from: `"Alpha Digital" <${smtpEmail}>`,
      to: "hello@example.com",
      replyTo: email,
      subject: "New Get a Quote Submission – Alpha Digital",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body {
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
              }
              .header {
                background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
                color: white;
                padding: 30px;
                text-align: center;
                border-radius: 8px 8px 0 0;
              }
              .content {
                background: #f9fafb;
                padding: 30px;
                border: 1px solid #e5e7eb;
                border-top: none;
                border-radius: 0 0 8px 8px;
              }
              .field {
                margin-bottom: 20px;
                padding-bottom: 15px;
                border-bottom: 1px solid #e5e7eb;
              }
              .field:last-child {
                border-bottom: none;
              }
              .label {
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 5px;
                display: block;
              }
              .value {
                color: #4b5563;
                font-size: 16px;
              }
              .footer {
                margin-top: 30px;
                padding-top: 20px;
                border-top: 1px solid #e5e7eb;
                font-size: 12px;
                color: #6b7280;
                text-align: center;
              }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>New Get a Quote Submission</h1>
              <p style="margin: 0;">Alpha Digital</p>
            </div>
            <div class="content">
              <div class="field">
                <span class="label">Name:</span>
                <span class="value">${name}</span>
              </div>
              <div class="field">
                <span class="label">Email:</span>
                <span class="value"><a href="mailto:${email}">${email}</a></span>
              </div>
              <div class="field">
                <span class="label">Phone Number:</span>
                <span class="value"><a href="tel:${phone}">${phone}</a></span>
              </div>
              <div class="field">
                <span class="label">Service Interested In:</span>
                <span class="value">${service}</span>
              </div>
              <div class="field">
                <span class="label">How did you hear about us?</span>
                <span class="value">${referral}</span>
              </div>
              <div class="footer">
                <p><strong>Submission Timestamp:</strong> ${timestamp}</p>
                <p>This email was sent from the Get a Quote form on the Alpha Digital website.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
New Get a Quote Submission – Alpha Digital

Name: ${name}
Email: ${email}
Phone Number: ${phone}
Service Interested In: ${service}
How did you hear about us?: ${referral}

Submission Timestamp: ${timestamp}

This email was sent from the Get a Quote form on the Alpha Digital website.
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: "Quote request submitted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Failed to send email. Please try again later." },
      { status: 500 }
    );
  }
}


