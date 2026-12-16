import Image from "next/image";
import { IconCheck, IconPlayerPlay } from "@tabler/icons-react";
import { Container } from "@/components/container";
import { SITE_INFO, STATS } from "@/data/site-data";

const HIGHLIGHTS = [
  "Declaraciones mensuales: IGV, Renta, PDT, PLAME y SIRE",
  "Constitución de E.I.R.L., S.A.C., S.R.L. y Asociaciones",
  "Defensa en fiscalizaciones SUNAT y notificaciones SUNAFIL",
  "Atención presencial en Chorrillos y 100% online nacional",
];

export function AboutAndStats() {
  return (
    <section id="nosotros" className="bg-background py-16 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-muted shadow-xs">
              <Image
                src="/about.jpeg"
                alt="Equipo de consultoría contable en reunión"
                fill
                className="object-cover"
              />
              <a
                href={SITE_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver videos informativos en YouTube"
                className="group absolute inset-0 flex items-center justify-center bg-black/20 transition-colors hover:bg-black/30"
              >
                <span className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-transform group-hover:scale-105">
                  <IconPlayerPlay className="size-5 fill-current" />
                </span>
              </a>
            </div>
            <p className="mt-3 text-xs text-muted-foreground sm:text-sm">
              Dirección general:{" "}
              <span className="font-medium text-foreground">
                {SITE_INFO.director}
              </span>{" "}
              · {SITE_INFO.directorRole}
            </p>
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-medium text-primary sm:text-sm">
              Sobre Nosotros
            </span>
            <h2 className="mt-1.5 text-2xl leading-snug font-semibold text-foreground sm:text-3xl lg:text-[34px]">
              Planificación Contable y Respaldo Tributario para tu Negocio
            </h2>
            <div className="mt-3.5 h-0.5 w-10 bg-primary" />

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              En{" "}
              <span className="font-medium text-foreground">
                {SITE_INFO.name}
              </span>{" "}
              acompañamos a emprendedores, mypes y empresas consolidadas en todo
              el Perú, brindando orden financiero, cumplimiento oportuno ante
              SUNAT y optimización de recursos bajo total transparencia.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <IconCheck
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    stroke={2}
                  />
                  <span className="text-sm leading-snug text-foreground/85 sm:text-[15px]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Barra de 4 indicadores */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-border/70 pt-12 text-center lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-3xl font-semibold text-foreground sm:text-4xl">
                {stat.value}
              </span>
              <span className="mt-2 text-xs text-muted-foreground sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
