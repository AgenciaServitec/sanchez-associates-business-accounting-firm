import Image from "next/image";
import {
  IconArrowRight,
  IconBuildingSkyscraper,
  IconCalculator,
  IconChartBar,
  IconFileInvoice,
  IconShieldCheck,
  IconUsers,
} from "@tabler/icons-react";
import { type ServiceItem, SITE_INFO } from "@/data/site-data";

function ServiceIcon({ name }: { name: ServiceItem["icon"] }) {
  const props = { className: "size-5 text-primary-foreground", stroke: 1.75 };
  switch (name) {
    case "building":
      return <IconBuildingSkyscraper {...props} />;
    case "calculator":
      return <IconCalculator {...props} />;
    case "receipt":
      return <IconFileInvoice {...props} />;
    case "shield":
      return <IconShieldCheck {...props} />;
    case "users":
      return <IconUsers {...props} />;
    default:
      return <IconChartBar {...props} />;
  }
}

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const whatsappServiceUrl = `https://wa.me/${SITE_INFO.phoneRaw}?text=${encodeURIComponent(
    `Hola Estudio Contable Sánchez & Asociados, quisiera realizar una consulta de asesoría sobre ${service.title}.`
  )}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-border/80 bg-card shadow-xs transition-shadow hover:shadow-md">
      <div className="relative h-48 w-full overflow-hidden bg-muted">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="relative flex flex-1 flex-col px-6 pt-9 pb-7 text-center">
        <div className="absolute -top-6 left-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-full bg-primary shadow-sm ring-4 ring-card">
          <ServiceIcon name={service.icon} />
        </div>

        <h3 className="text-lg font-medium text-foreground sm:text-xl">
          {service.title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          {service.description}
        </p>

        <div className="mt-5">
          <a
            href={whatsappServiceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-[var(--brand-navy)]"
          >
            <span>Consultar servicio</span>
            <IconArrowRight
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
              stroke={1.75}
            />
          </a>
        </div>
      </div>
    </article>
  );
}
