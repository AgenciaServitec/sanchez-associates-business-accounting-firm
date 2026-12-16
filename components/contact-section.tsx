"use client";

import { useState } from "react";
import {
  IconBrandWhatsapp,
  IconCheck,
  IconLoader2,
  IconSend,
} from "@tabler/icons-react";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_SERVICES, SITE_INFO } from "@/data/site-data";
import { contactSchema } from "@/lib/validations/contact";

type FieldErrors = Partial<
  Record<"name" | "phone" | "email" | "service" | "message", string[]>
>;

export function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(CONTACT_SERVICES[1]);
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setStatus("idle");
    setServerError("");

    const validation = contactSchema.safeParse({
      name,
      phone,
      email,
      service,
      message,
    });

    if (!validation.success) {
      setErrors(validation.error.flatten().fieldErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error || "Ocurrió un error al enviar tu consulta.");
        setStatus("error");
        return;
      }

      setStatus("success");
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setServerError("Error de conexión. Por favor, intenta nuevamente.");
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="bg-background pt-16 lg:pt-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium text-primary sm:text-sm">
            Atención Directa
          </span>
          <h2 className="mt-1.5 text-2xl font-semibold text-foreground sm:text-3xl lg:text-4xl">
            Solicita una Consulta de Asesoría
          </h2>
          <div className="mx-auto mt-3.5 h-0.5 w-10 bg-primary" />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Envíanos tu consulta por correo o contáctanos directamente por
            WhatsApp para atender tu caso a la brevedad.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <div>
            <Input
              placeholder="Nombre completo o Empresa *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name}
              className="h-10 bg-muted/40 text-sm"
            />
            {errors.name?.[0] && (
              <p className="mt-1 text-xs text-destructive">{errors.name[0]}</p>
            )}
          </div>

          <div>
            <Input
              type="tel"
              placeholder="Teléfono / WhatsApp *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={!!errors.phone}
              className="h-10 bg-muted/40 text-sm"
            />
            {errors.phone?.[0] && (
              <p className="mt-1 text-xs text-destructive">{errors.phone[0]}</p>
            )}
          </div>

          <div>
            <Input
              type="email"
              placeholder="Correo electrónico (opcional)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!errors.email}
              className="h-10 bg-muted/40 text-sm"
            />
            {errors.email?.[0] && (
              <p className="mt-1 text-xs text-destructive">{errors.email[0]}</p>
            )}
          </div>

          <div>
            <Select value={service} onValueChange={setService}>
              <SelectTrigger
                aria-label="Tipo de consulta"
                className="w-full bg-muted/40 text-sm"
              >
                <SelectValue placeholder="Selecciona un servicio" />
              </SelectTrigger>
              <SelectContent>
                {CONTACT_SERVICES.map((item) => (
                  <SelectItem key={item} value={item} className="text-sm">
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.service?.[0] && (
              <p className="mt-1 text-xs text-destructive">
                {errors.service[0]}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <Textarea
              rows={3}
              placeholder="Cuéntanos brevemente tu consulta o situación actual (opcional)..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-invalid={!!errors.message}
              className="resize-none bg-muted/40 text-sm"
            />
            {errors.message?.[0] && (
              <p className="mt-1 text-xs text-destructive">
                {errors.message[0]}
              </p>
            )}
          </div>

          {status === "success" && (
            <div className="flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 sm:col-span-2">
              <IconCheck className="size-4 shrink-0" stroke={2} />
              <span>
                Tu consulta fue enviada correctamente. Nos comunicaremos contigo
                muy pronto.
              </span>
            </div>
          )}

          {status === "error" && (
            <div className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive sm:col-span-2">
              {serverError}
            </div>
          )}

          <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-10 flex-1 gap-2 text-sm font-medium"
            >
              {isSubmitting ? (
                <>
                  <IconLoader2 className="size-4 animate-spin" />
                  <span>Enviando consulta...</span>
                </>
              ) : (
                <>
                  <IconSend className="size-4" stroke={1.75} />
                  <span>Enviar Consulta por Correo</span>
                </>
              )}
            </Button>

            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border bg-background px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <IconBrandWhatsapp
                className="size-4 text-primary"
                stroke={1.75}
              />
              <span>Escribir por WhatsApp</span>
            </a>
          </div>
        </form>
      </Container>

      {/* Mapa de ubicación en Chorrillos (Av. Ariosto Matellini 677) */}
      <div className="mt-16 h-[380px] w-full border-t border-border bg-muted">
        <iframe
          title="Ubicación Estudio Contable Empresarial Sánchez & Asociados"
          src="https://www.google.com/maps?q=Av.+Ariosto+Matellini+677,+Chorrillos,+Lima,+Peru&output=embed"
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
