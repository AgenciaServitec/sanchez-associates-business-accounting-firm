import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  IconBrandFacebook,
  IconBrandWhatsapp,
  IconBrandYoutube,
  IconChevronRight,
  IconClock,
  IconMapPin,
  IconPhone,
} from "@tabler/icons-react";
import { Container } from "@/components/container";
import { CurrentYear } from "@/components/current-year";
import { NAV_LINKS, SERVICES, SITE_INFO } from "@/data/site-data";

export function Footer() {
  return (
    <footer className="w-full">
      {/* Banner CTA superior */}
      <div className="bg-primary py-7 text-primary-foreground">
        <Container className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-base font-medium sm:text-lg">
              ¿Necesitas asesoría contable o recibiste una notificación de
              SUNAT?
            </p>
            <p className="mt-0.5 text-xs text-primary-foreground/85 sm:text-sm">
              Agenda hoy tu consulta de asesoría personalizada con nuestro
              equipo.
            </p>
          </div>
          <a
            href={SITE_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[var(--brand-navy)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--brand-navy)]/90"
          >
            <IconBrandWhatsapp className="size-4" stroke={1.75} />
            <span>Hablar con un Asesor</span>
          </a>
        </Container>
      </div>

      {/* Cuerpo principal del Footer en 4 columnas */}
      <div className="border-b border-border bg-muted/30 py-14 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Columna 1: Identidad y redes */}
            <div className="lg:col-span-4">
              <Link href="#inicio" className="inline-flex items-center gap-3">
                <div className="relative size-12 shrink-0">
                  <Image
                    src="/logo.png"
                    alt={SITE_INFO.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-base leading-tight font-semibold text-foreground sm:text-lg">
                    {SITE_INFO.shortName}
                  </span>
                  <span className="text-xs leading-tight text-muted-foreground sm:text-[13px]">
                    {SITE_INFO.tagline}
                  </span>
                </div>
              </Link>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                <span className="font-medium text-foreground">
                  {SITE_INFO.name}
                </span>
                . Más de 20 años brindando soluciones contables, tributarias,
                laborales y societarias con atención presencial en Lima y 100%
                online a nivel nacional.
              </p>

              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href={SITE_INFO.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex size-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <IconBrandFacebook className="size-4" stroke={1.75} />
                </a>
                <a
                  href={SITE_INFO.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="flex size-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <IconBrandYoutube className="size-4" stroke={1.75} />
                </a>
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex size-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <IconBrandWhatsapp className="size-4" stroke={1.75} />
                </a>
              </div>
            </div>

            {/* Columna 2: Enlaces verticales a las secciones */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-medium text-foreground sm:text-base">
                Navegación
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      <IconChevronRight
                        className="size-3.5 shrink-0 text-[var(--brand-gold)]"
                        stroke={2}
                      />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Columna 3: Enlaces verticales a servicios */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-medium text-foreground sm:text-base">
                Nuestros Servicios
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      href="#servicios"
                      className="inline-flex items-start gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      <IconChevronRight
                        className="mt-1 size-3.5 shrink-0 text-[var(--brand-gold)]"
                        stroke={2}
                      />
                      <span className="leading-snug">{service.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Columna 4: Contacto, dirección y horario */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-medium text-foreground sm:text-base">
                Contacto y Ubicación
              </h3>
              <ul className="mt-4 flex flex-col gap-3.5 text-sm text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <IconMapPin
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    stroke={1.75}
                  />
                  <div>
                    <p className="leading-snug text-foreground/90">
                      {SITE_INFO.address}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground/85 sm:text-[13px]">
                      {SITE_INFO.addressReference}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-2.5">
                  <IconPhone
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    stroke={1.75}
                  />
                  <div className="flex flex-col gap-0.5">
                    <a
                      href={SITE_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/90 transition-colors hover:text-primary"
                    >
                      Cel / WhatsApp: {SITE_INFO.phoneDisplay}
                    </a>
                    <a
                      href="tel:+5112524915"
                      className="transition-colors hover:text-primary"
                    >
                      Fijo: {SITE_INFO.landline}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-2.5">
                  <IconClock
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    stroke={1.75}
                  />
                  <div>
                    <p className="text-foreground/90">{SITE_INFO.schedule}</p>
                    <p className="mt-1 text-xs text-muted-foreground/85 sm:text-[13px]">
                      Español e Inglés · Lima y Provincias
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Barra de copyright */}
          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:text-sm">
            <p>
              &copy;{" "}
              <Suspense fallback="2026">
                <CurrentYear />
              </Suspense>{" "}
              {SITE_INFO.name}. Todos los derechos reservados.
            </p>
            <p className="text-muted-foreground/85">Chorrillos, Lima - Perú</p>
          </div>
        </Container>
      </div>

      {/* Franja inferior de crédito */}
      <div className="bg-primary py-3 text-center text-xs text-primary-foreground/90 sm:text-sm">
        <Container>
          <p>
            Desarrollado por{" "}
            <a
              href="https://servitec.site"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline underline-offset-2 hover:text-white"
            >
              Servitec.site
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
