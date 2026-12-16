import { z } from "zod";
import { CONTACT_SERVICES } from "@/data/site-data";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Ingresa tu nombre completo o razón social (mínimo 3 caracteres).")
    .max(100, "El nombre no debe superar los 100 caracteres."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[0-9+\s()-]{7,15}$/,
      "Ingresa un número de teléfono o WhatsApp válido (7 a 15 dígitos)."
    ),
  email: z
    .string()
    .trim()
    .email("Ingresa un correo electrónico válido.")
    .optional()
    .or(z.literal("")),
  service: z.enum(CONTACT_SERVICES as [string, ...string[]], {
    message: "Selecciona un servicio válido.",
  }),
  message: z
    .string()
    .trim()
    .max(1000, "La consulta no debe superar los 1000 caracteres.")
    .optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
