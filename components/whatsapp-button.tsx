"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  IconBrandWhatsapp,
  IconChevronRight,
  IconSend,
  IconX,
} from "@tabler/icons-react";
import { SITE_INFO } from "@/data/site-data";

const QUICK_QUESTIONS = [
  {
    label: "¿Recibiste una notificación o multa de SUNAT?",
    message:
      "Hola Estudio Contable Sánchez & Asociados, recibí una notificación de SUNAT y quisiera una consulta de asesoría.",
  },
  {
    label: "¿Deseas constituir tu empresa (E.I.R.L. o S.A.C.)?",
    message:
      "Hola Estudio Contable Sánchez & Asociados, quisiera información para constituir mi empresa.",
  },
  {
    label: "¿Necesitas poner al día tu contabilidad o SIRE?",
    message:
      "Hola Estudio Contable Sánchez & Asociados, necesito asesoría para actualizar mi contabilidad y libros SIRE.",
  },
  {
    label: "Consulta sobre planillas, PLAME o SUNAFIL",
    message:
      "Hola Estudio Contable Sánchez & Asociados, quisiera realizar una consulta laboral sobre PLAME o SUNAFIL.",
  },
];

export function WhatsAppButton() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState("");

  useEffect(() => {
    if (bubbleDismissed || menuOpen) return;

    const initialTimer = setTimeout(() => {
      setIsTyping(false);
    }, 1100);

    const interval = setInterval(() => {
      setIsTyping(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % QUICK_QUESTIONS.length);
        setIsTyping(false);
      }, 950);
    }, 5200);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [bubbleDismissed, menuOpen]);

  const buildWhatsAppUrl = (text: string) =>
    `https://wa.me/${SITE_INFO.phoneRaw}?text=${encodeURIComponent(text)}`;

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      customMessage.trim() ||
      "Hola Estudio Contable Sánchez & Asociados, quisiera solicitar una consulta de asesoría.";
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
    setCustomMessage("");
  };

  const activeQuestion = QUICK_QUESTIONS[currentIndex];

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Ventana de atención directa */}
      {menuOpen && (
        <div className="w-[320px] overflow-hidden rounded-xl border border-border/90 bg-card shadow-xl sm:w-[360px]">
          {/* Cabecera corporativa con logotipo */}
          <div className="flex items-center justify-between bg-[var(--brand-navy)] px-4 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <div className="relative size-9 shrink-0 overflow-hidden rounded-full bg-white p-0.5">
                <Image
                  src="/logo.png"
                  alt={SITE_INFO.shortName}
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-sm leading-tight font-medium">
                  {SITE_INFO.shortName} · Sánchez &amp; Asociados
                </p>
                <p className="mt-0.5 text-xs text-white/75">
                  Atención Contable y Tributaria
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-md p-1.5 text-white/75 transition-colors hover:bg-white/10 hover:text-white"
            >
              <IconX className="size-4" stroke={1.75} />
            </button>
          </div>

          {/* Mensaje de bienvenida tipo chat real */}
          <div className="space-y-2.5 bg-muted/40 p-3.5">
            <div className="rounded-lg rounded-tl-xs border border-border/70 bg-background px-3.5 py-2.5 text-xs leading-relaxed text-foreground/85 shadow-2xs sm:text-[13px]">
              Hola, ¿en qué área podemos asesorar hoy a tu empresa? Elige una
              consulta rápida o escríbenos directamente:
            </div>

            {/* Opciones rápidas */}
            <div className="space-y-1.5">
              {QUICK_QUESTIONS.map((item) => (
                <a
                  key={item.label}
                  href={buildWhatsAppUrl(item.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2.5 rounded-lg border border-border/80 bg-background px-3.5 py-2.5 text-left text-xs text-foreground/90 transition-all hover:border-primary/40 hover:bg-primary/[0.03] sm:text-[13px]"
                >
                  <span className="leading-snug">{item.label}</span>
                  <IconChevronRight
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                    stroke={1.75}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Caja de mensaje personalizado */}
          <form
            onSubmit={handleCustomSubmit}
            className="flex items-center gap-2 border-t border-border bg-background p-2.5"
          >
            <input
              type="text"
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Escribe tu consulta aquí..."
              className="h-9 flex-1 rounded-md border border-input bg-muted/40 px-3 text-xs text-foreground placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden sm:text-[13px]"
            />
            <button
              type="submit"
              aria-label="Enviar mensaje por WhatsApp"
              className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[#25D366] text-white transition-colors hover:bg-[#1ebe5d]"
            >
              <IconSend className="size-4" stroke={1.75} />
            </button>
          </form>
        </div>
      )}

      {/* Fila inferior: Globito de pregunta + Botón WhatsApp */}
      <div className="flex items-center gap-3">
        {!bubbleDismissed && !menuOpen && (
          <div className="relative flex max-w-[250px] items-center gap-2 rounded-xl border border-border/90 bg-card px-3.5 py-2.5 shadow-md sm:max-w-[290px]">
            {/* Triángulo indicador hacia el botón */}
            <span
              aria-hidden="true"
              className="absolute top-1/2 -right-1.5 size-3 -translate-y-1/2 rotate-45 border-t border-r border-border/90 bg-card"
            />

            <a
              href={buildWhatsAppUrl(activeQuestion.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 min-w-0 flex-1 text-left"
            >
              {isTyping ? (
                <div
                  className="flex h-5 items-center gap-1 px-1"
                  aria-label="Escribiendo..."
                >
                  <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/65 [animation-delay:-0.3s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/65 [animation-delay:-0.15s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/65" />
                </div>
              ) : (
                <p className="text-xs leading-snug text-foreground/90 sm:text-[13px]">
                  {activeQuestion.label}
                </p>
              )}
            </a>

            <button
              type="button"
              onClick={() => setBubbleDismissed(true)}
              aria-label="Ocultar mensaje"
              className="relative z-10 shrink-0 rounded-full p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <IconX className="size-3.5" stroke={1.75} />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Contactar por WhatsApp"
          className="flex size-13 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#1ebe5d] focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:outline-hidden sm:size-14"
        >
          {menuOpen ? (
            <IconX className="size-6" stroke={1.75} />
          ) : (
            <IconBrandWhatsapp className="size-7" stroke={1.75} />
          )}
        </button>
      </div>
    </div>
  );
}
