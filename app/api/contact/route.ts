import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { fullName, email, phone, subject, message } = body;

    if (!fullName || !email || !message) {
      return NextResponse.json(
        { ok: false, message: "Zorunlu alanlar eksik." },
        { status: 400 }
      );
    }
    // SMTP transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Mail içeriği
    await transporter.sendMail({
      from: `"İletişim Formu" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO,
      subject: `Yeni mesaj: ${subject || "Başlıksız"}`,
      text: `
Ad Soyad: ${fullName}
E-posta: ${email}
Telefon: ${phone || "-"}
Konu: ${subject || "-"}

Mesaj:
${message}
      `,
    });

    return NextResponse.json({ ok: true, message: "Mesaj gönderildi." });
  } catch (error) {
    console.error("CONTACT API ERROR:", error);
    return NextResponse.json(
      { ok: false, message: "Sunucu hatası. Daha sonra tekrar deneyin." },
      { status: 500 }
    );
  }
}
