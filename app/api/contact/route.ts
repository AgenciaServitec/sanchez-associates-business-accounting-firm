import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validations/contact";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Datos inválidos",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, phone, email, service, message } = parsed.data;
    const toEmail =
      process.env.CONTACT_TO_EMAIL || "est_contable_sanchez@hotmail.com";

    const { error } = await resend.emails.send({
      // Cambia este remitente por uno de tu dominio verificado en Resend en producción
      from: "Web E.C.E.S. <onboarding@resend.dev>",
      to: [toEmail],
      replyTo: email || undefined,
      subject: `Nueva consulta web: ${service} - ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b; border: 1px solid #e2e8f0; border-radius: 6px; overflow: hidden;">
          <div style="background-color: #162d4c; color: #ffffff; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 18px;">Nueva Consulta desde la Web</h2>
            <p style="margin: 4px 0 0; font-size: 13px; color: #cbd5e1;">Estudio Contable Empresarial Sánchez &amp; Asociados</p>
          </div>
          <div style="padding: 24px; line-height: 1.6; font-size: 14px;">
            <p><strong>Nombre / Empresa:</strong> ${name}</p>
            <p><strong>Teléfono / WhatsApp:</strong> ${phone}</p>
            <p><strong>Correo de contacto:</strong> ${email || "No especificado"}</p>
            <p><strong>Servicio de interés:</strong> ${service}</p>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
            <p style="margin-bottom: 6px;"><strong>Detalle de la consulta:</strong></p>
            <p style="background: #f8fafc; padding: 12px; border-radius: 4px; margin: 0;">
              ${message ? message.replace(/\n/g, "<br/>") : "El cliente solicita información general sobre el servicio seleccionado."}
            </p>
          </div>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        { error: "No se pudo enviar el correo. Intenta nuevamente." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}