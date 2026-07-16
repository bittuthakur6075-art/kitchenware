import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Input sanitization to prevent XSS in email HTML
function sanitize(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, company, email, phone, message } = body;

    // Server-side validation
    if (!name || !company || !email || !phone || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format." },
        { status: 400 }
      );
    }

    // Enforce max length to prevent abuse
    if (name.length > 200 || company.length > 200 || email.length > 254 || phone.length > 30 || message.length > 5000) {
      return NextResponse.json(
        { error: "One or more fields exceed the maximum allowed length." },
        { status: 400 }
      );
    }

    // Configure SMTP transporter (using environment variables)
    const hasSmtpConfig = 
      process.env.SMTP_HOST && 
      process.env.SMTP_PORT && 
      process.env.SMTP_USER && 
      process.env.SMTP_PASS;

    if (hasSmtpConfig) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: process.env.SMTP_PORT === "465",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const safeName = sanitize(name);
      const safeCompany = sanitize(company);
      const safeEmail = sanitize(email);
      const safePhone = sanitize(phone);
      const safeMessage = sanitize(message);

      // 1. Send email notification to admin
      await transporter.sendMail({
        from: `"${name} via Ortex B2B" <${process.env.SMTP_USER}>`,
        to: process.env.ADMIN_EMAIL || "sales@ortexindustries.in",
        replyTo: email,
        subject: `New B2B Sourcing Enquiry - ${company}`,
        text: `Name: ${name}\nCompany: ${company}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`,
        html: `
          <h3>New B2B Sourcing Enquiry</h3>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Company:</strong> ${safeCompany}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Phone:</strong> ${safePhone}</p>
          <p><strong>Message:</strong></p>
          <p>${safeMessage.replace(/\n/g, "<br>")}</p>
        `,
      });

      // 2. Send confirmation email back to the user
      await transporter.sendMail({
        from: `"Ortex Industries" <${process.env.SMTP_USER}>`,
        to: email,
        subject: `Enquiry Received - Ortex Industries`,
        text: `Dear ${name},\n\nThank you for reaching out to Ortex Industries. We have received your inquiry for ${company} and our sourcing specialist will get back to you within 24 hours.\n\nBest regards,\nOrtex Sourcing Team`,
        html: `
          <p>Dear ${safeName},</p>
          <p>Thank you for reaching out to Ortex Industries.</p>
          <p>We have received your B2B sourcing enquiry for <strong>${safeCompany}</strong>. Our dedicated B2B sourcing team is reviewing your specifications and will get back to you with custom price sheets and a blueprint assessment within 24 hours.</p>
          <br>
          <p>Best regards,</p>
          <p><strong>Ortex Sourcing Team</strong><br>Ortex Industries Private Limited</p>
        `,
      });
    } else {
      console.warn("[ORTEX] SMTP credentials not configured. Enquiry received but email not sent.");
    }

    return NextResponse.json({ success: true, message: "Enquiry submitted successfully." });
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : "Unknown error";
    console.error("[ORTEX] Contact API error:", errMsg);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
