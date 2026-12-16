import Image from "next/image";
import { IconCircleCheck } from "@tabler/icons-react";
import { Container } from "@/components/container";
import { ServiceCard } from "@/components/service-card";
import { ENTITIES, EXTRA_SERVICES, SERVICES } from "@/data/site-data";

export function ServicesSection() {
  return (
    <>
      <section
        id="servicios"
        className="border-y border-border/70 bg-muted/50 py-16 lg:py-24"
      >
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-medium text-primary sm:text-sm">
              Áreas de Práctica
            </span>
            <h2 className="mt-1.5 text-2xl font-semibold text-foreground sm:text-3xl lg:text-4xl">
              Nuestros Servicios
            </h2>
            <div className="mx-auto mt-3.5 h-0.5 w-10 bg-primary" />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Cobertura integral desde la constitución formal de tu empresa
              hasta la defensa tributaria y administración de planillas.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          {/* Bloque complementario: Trámites Especiales */}
          <div className="mt-10 rounded-sm border border-border/80 bg-card p-6 shadow-xs sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-md">
                <h3 className="text-base font-medium text-foreground sm:text-lg">
                  Trámites Especiales y Sistemas de Facturación
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground sm:text-[15px]">
                  Complementamos tu gestión operativa con registros sectoriales
                  y herramientas digitales:
                </p>
              </div>
              <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {EXTRA_SERVICES.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm text-foreground/85 sm:text-[15px]"
                  >
                    <IconCircleCheck
                      className="size-4 shrink-0 text-[var(--brand-gold)]"
                      stroke={1.75}
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Franja de logotipos de entidades */}
      <section className="border-b border-border/60 bg-background py-12">
        <Container>
          <p className="mb-8 text-center text-xs text-muted-foreground sm:text-sm">
            Gestión especializada y representación ante las principales
            entidades del Perú
          </p>
          <div className="grid grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-3 lg:grid-cols-6">
            {ENTITIES.map((entity) => (
              <div
                key={entity.name}
                className="relative h-12 w-32 opacity-80 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
              >
                <Image
                  src={entity.src}
                  alt={entity.name}
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
