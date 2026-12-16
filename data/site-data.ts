export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: "building" | "calculator" | "receipt" | "shield" | "users" | "chart";
}

export interface EntityLogo {
  name: string;
  src: string;
}

// Correo: estudiocontableempresarialsanc@gmail.com
// Clave: Ew+6%%5%w*3F

export const SITE_INFO = {
  shortName: "E.C.E.S.",
  name: "Estudio Contable Empresarial Sánchez & Asociados",
  tagline: "Contabilidad & Asesoría",
  director: "Dennis Raúl Sánchez Solórzano",
  directorRole: "Contador General y Gerente General",
  experience: "+20 años",
  phoneDisplay: "949 730 886",
  phoneRaw: "51949730886",
  landline: "(01) 252-4915",
  schedule: "Lunes a Viernes: 09:00 - 22:00",
  address:
    "Av. Ariosto Matellini N° 677, Ofic. 301, Urb. Nuevo Chorrillos, Chorrillos",
  addressReference:
    "Frente al Parque de Av. El Sol, cerca a Av. Guardia Civil y Estación Final del Metropolitano",
  modalities:
    "Atención presencial en Lima y 100% online a nivel nacional (Español e Inglés)",
  whatsappUrl:
    "https://wa.me/51949730886?text=Hola%20Estudio%20Contable%20S%C3%A1nchez%20%26%20Asociados%2C%20quisiera%20solicitar%20una%20consulta%20de%20asesor%C3%ADa.",
  socials: {
    facebook:
      "https://www.facebook.com/EstudioContableContadorAsesorTributario/",
    youtube: "https://www.youtube.com/@estudiocontableempresarial_1",
  },
};

export const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Contacto", href: "#contacto" },
];

export const STATS = [
  { value: "+20", label: "Años de experiencia" },
  { value: "100%", label: "Atención online y presencial" },
  { value: "7", label: "Áreas de especialidad" },
  { value: "2", label: "Idiomas: Español e Inglés" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "constitucion",
    title: "Constitución y Formalización",
    description:
      "Asesoría para creación de E.I.R.L., S.A.C., S.R.L., S.A., ONG y asociaciones. Obtención de Ficha RUC, Clave SOL, trámites en SUNARP y legalización de libros.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80",
    icon: "building",
  },
  {
    id: "contabilidad",
    title: "Contabilidad Integral y SIRE",
    description:
      "Llevado de contabilidad computarizada y libros electrónicos (SIRE SUNAT), actualización de contabilidades atrasadas y elaboración de estados financieros.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
    icon: "calculator",
  },
  {
    id: "tributaria",
    title: "Gestión Tributaria y Declaraciones",
    description:
      "Cálculo y declaración mensual de IGV y Renta (1ra a 5ta categoría), Renta Anual, envío de PDT, devolución de impuestos y fraccionamiento de deudas.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    icon: "receipt",
  },
  {
    id: "defensa",
    title: "Defensa Tributaria y Fiscalizaciones",
    description:
      "Representación y acompañamiento técnico en procesos de fiscalización ante SUNAT, levantamiento de observaciones y gestión para anular multas tributarias.",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
    icon: "shield",
  },
  {
    id: "laboral",
    title: "Gestión Laboral y SUNAFIL",
    description:
      "Administración de planillas, presentación mensual de PLAME, cálculo y liquidación de beneficios sociales y atención oportuna de notificaciones de SUNAFIL.",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80",
    icon: "users",
  },
  {
    id: "auditoria",
    title: "Auditoría, Finanzas y Aduanas",
    description:
      "Auditorías contables, tributarias y operativas, estructuración financiera para créditos bancarios y asesoría en trámites aduaneros de importación y exportación.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    icon: "chart",
  },
];

export const EXTRA_SERVICES = [
  "Registro y acreditación REMYPE",
  "Trámites ante OSCE para proveedores del Estado",
  "Registro de marcas y propiedad intelectual en INDECOPI",
  "Sistemas contables y de facturación electrónica",
];

export const ENTITIES: EntityLogo[] = [
  { name: "SUNAT", src: "/sunat.png" },
  { name: "SUNARP", src: "/sunarp.png" },
  { name: "SUNAFIL", src: "/sunafil.png" },
  { name: "REMYPE", src: "/remype.png" },
  { name: "OSCE", src: "/osce.png" },
  { name: "INDECOPI", src: "/indecopi.png" },
];

export const CONTACT_SERVICES = [
  "Constitución de Empresa (E.I.R.L. / S.A.C.)",
  "Contabilidad Mensual y SIRE SUNAT",
  "Declaraciones IGV, Renta y PDT",
  "Defensa Tributaria / Notificación SUNAT",
  "Gestión Laboral, PLAME y SUNAFIL",
  "Auditoría, REMYPE, OSCE o INDECOPI",
];

export const TESTIMONIALS = [
  {
    name: "Carlos Mendoza R.",
    role: "Gerente General · Empresa Comercializadora (Lima)",
    quote:
      "Nos ayudaron a ordenar dos años de contabilidad atrasada y resolver una notificación de SUNAT sin complicaciones. Su acompañamiento mensual nos da total tranquilidad.",
  },
  {
    name: "María Elena Torres",
    role: "Fundadora · Servicios Logísticos S.A.C.",
    quote:
      "Constituimos nuestra S.A.C. desde cero con ellos, incluyendo Clave SOL, libros societarios y registro REMYPE. Todo fue rápido, claro y con atención permanente.",
  },
  {
    name: "Jorge Luis Paredes",
    role: "Administrador · Importadora en Provincia",
    quote:
      "Trabajamos 100% online desde provincia para nuestras declaraciones de IGV, PLAME y libros electrónicos SIRE. Siempre responden a tiempo y previenen cualquier contingencia.",
  },
];
