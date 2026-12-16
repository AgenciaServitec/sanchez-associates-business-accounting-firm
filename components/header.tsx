"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  IconBrandWhatsapp,
  IconClock,
  IconMapPin,
  IconMenu2,
  IconPhone,
  IconX,
} from "@tabler/icons-react";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, SITE_INFO } from "@/data/site-data";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background shadow-xs">
      {/* Topbar superior compacta */}
      <div className="bg-[var(--brand-navy)] text-[11px] text-white/90 sm:text-xs">
        <Container className="flex h-9 items-center justify-between gap-3 sm:h-10">
          <div className="flex min-w-0 items-center gap-4 lg:gap-6">
            {/* En móvil se muestra corto para evitar salto de línea */}
            <span className="flex min-w-0 items-center gap-1.5">
              <IconMapPin
                className="size-3.5 shrink-0 text-[var(--brand-gold)]"
                stroke={1.75}
              />
              <span className="truncate">
                <span className="sm:hidden">
                  Av. Ariosto Matellini 677, Chorrillos
                </span>
                <span className="hidden sm:inline">
                  Av. Ariosto Matellini 677, Ofic. 301, Chorrillos
                </span>
              </span>
            </span>

            <span className="hidden items-center gap-1.5 lg:flex">
              <IconClock
                className="size-3.5 shrink-0 text-[var(--brand-gold)]"
                stroke={1.75}
              />
              <span>{SITE_INFO.schedule}</span>
            </span>

            <a
              href={`tel:+51${SITE_INFO.phoneDisplay.replace(/\s/g, "")}`}
              className="hidden shrink-0 items-center gap-1.5 transition-colors hover:text-white md:flex"
            >
              <IconPhone
                className="size-3.5 shrink-0 text-[var(--brand-gold)]"
                stroke={1.75}
              />
              <span>
                {SITE_INFO.phoneDisplay} / {SITE_INFO.landline}
              </span>
            </a>
          </div>

          {/* En móvil va un enlace compacto; en tablet/desktop el botón estilizado */}
          <a
            href={SITE_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-medium text-[var(--brand-gold)] hover:underline sm:hidden"
          >
            <IconBrandWhatsapp className="size-3.5" stroke={1.75} />
            <span>WhatsApp</span>
          </a>

          <Button
            asChild
            size="sm"
            className="hidden h-7 rounded-sm px-3 text-xs font-medium sm:inline-flex"
          >
            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              <IconBrandWhatsapp className="size-3.5" stroke={1.75} />
              <span>Consulta Gratuita</span>
            </a>
          </Button>
        </Container>
      </div>

      {/* Navbar principal */}
      <div className="border-b border-border bg-background/95 backdrop-blur-xs">
        <Container className="flex h-16 items-center justify-between gap-4 sm:h-20">
          <Link
            href="#inicio"
            className="flex min-w-0 items-center gap-2.5 sm:gap-3"
          >
            <div className="relative size-11 shrink-0 sm:size-13">
              <Image
                src="/logo.png"
                alt={SITE_INFO.name}
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="text-sm leading-tight font-semibold text-foreground sm:text-base lg:text-lg">
                {SITE_INFO.shortName}
              </span>
              <span className="truncate text-[11px] leading-tight text-muted-foreground sm:text-xs">
                <span className="sm:hidden">{SITE_INFO.tagline}</span>
                <span className="hidden sm:inline">
                  Sánchez &amp; Asociados · {SITE_INFO.tagline}
                </span>
              </span>
            </div>
          </Link>

          {/* Navegación Desktop */}
          <nav className="hidden items-center gap-6 md:flex lg:gap-8">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-normal text-foreground/80 transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Botón menú móvil */}
          <Button
            variant="ghost"
            size="icon"
            className="size-9 shrink-0 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {mobileOpen ? (
              <IconX className="size-5" stroke={1.75} />
            ) : (
              <IconMenu2 className="size-5" stroke={1.75} />
            )}
          </Button>
        </Container>

        {/* Menú desplegable móvil */}
        {mobileOpen && (
          <div className="border-t border-border bg-background md:hidden">
            <Container className="flex flex-col gap-1 py-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-2 py-2.5 text-sm text-foreground/85 transition-colors hover:bg-muted hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}

              <div className="mt-3 space-y-1.5 border-t border-border/60 px-2 pt-3 text-xs text-muted-foreground">
                <p className="flex items-center gap-2">
                  <IconPhone
                    className="size-3.5 shrink-0 text-primary"
                    stroke={1.75}
                  />
                  <span>
                    {SITE_INFO.phoneDisplay} / {SITE_INFO.landline}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <IconClock
                    className="size-3.5 shrink-0 text-primary"
                    stroke={1.75}
                  />
                  <span>{SITE_INFO.schedule}</span>
                </p>
              </div>

              <Button asChild className="mt-3 h-10 w-full font-medium">
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2"
                >
                  <IconBrandWhatsapp className="size-4" stroke={1.75} />
                  <span>Solicitar Primera Asesoría Gratuita</span>
                </a>
              </Button>
            </Container>
          </div>
        )}
      </div>
    </header>
  );
}
