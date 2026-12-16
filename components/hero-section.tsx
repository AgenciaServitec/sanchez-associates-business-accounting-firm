import Image from "next/image";
import Link from "next/link";
import { IconArrowRight, IconBrandWhatsapp } from "@tabler/icons-react";
import { Container } from "@/components/container";
import { SITE_INFO } from "@/data/site-data";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[430px] items-center overflow-hidden lg:min-h-[480px]"
    >
      <Image
        src="/hero.jpeg"
        alt="Asesoría contable y tributaria empresarial"
        fill
        priority
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-navy)]/95 via-[var(--brand-navy)]/82 to-[var(--brand-navy)]/45" />

      <Container className="relative z-10 py-14 sm:py-16 lg:py-20">
        <div className="max-w-xl text-white">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-0.5 w-8 bg-[var(--brand-gold)]" />
            <span className="text-xs font-medium tracking-wider text-[var(--brand-gold)] uppercase sm:text-[13px]">
              Estudio Contable Sánchez &amp; Asociados
            </span>
          </div>

          <h1 className="text-2xl leading-snug font-semibold text-white sm:text-3xl lg:text-[42px] lg:leading-[1.18]">
            Asesoría Contable y Tributaria Integral para tu Empresa
          </h1>

          <p className="mt-4 text-sm leading-relaxed font-normal text-white/85 sm:text-base lg:text-[17px]">
            Respaldo contable, tributario, laboral y societario en Lima y todo
            el Perú. Ordena tus finanzas y evita contingencias ante SUNAT y
            SUNAFIL.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:px-6 sm:py-3"
            >
              <IconBrandWhatsapp className="size-4" stroke={1.75} />
              <span>Consulta de Asesoría</span>
            </a>

            <Link
              href="#servicios"
              className="inline-flex items-center gap-2 rounded-sm bg-white px-5 py-2.5 text-sm font-medium text-[var(--brand-navy)] transition-colors hover:bg-white/90 sm:px-6 sm:py-3"
            >
              <span>Ver Servicios</span>
              <IconArrowRight className="size-4" stroke={1.75} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
