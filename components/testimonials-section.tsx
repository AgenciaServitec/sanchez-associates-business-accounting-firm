import { IconQuote } from "@tabler/icons-react";
import { Container } from "@/components/container";
import { TESTIMONIALS } from "@/data/site-data";

export function TestimonialsSection() {
  return (
    <section
      id="testimonios"
      className="border-b border-border/60 bg-muted/50 py-16 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium text-primary sm:text-sm">
            Testimonios
          </span>
          <h2 className="mt-1.5 text-2xl font-semibold text-foreground sm:text-3xl lg:text-4xl">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <div className="mx-auto mt-3.5 h-0.5 w-10 bg-primary" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="flex flex-col justify-between rounded-sm border border-border/80 bg-card p-7 text-center shadow-xs"
            >
              <div>
                <div className="mx-auto mb-4 flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <IconQuote className="size-4" stroke={1.75} />
                </div>

                <p className="text-base font-medium text-foreground">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                  {item.role}
                </p>

                <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
