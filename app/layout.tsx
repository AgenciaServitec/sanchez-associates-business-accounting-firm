import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SITE_INFO } from "@/data/site-data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.eces.com.pe";

export const viewport: Viewport = {
  themeColor: "#162d4c",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "E.C.E.S. | Estudio Contable Empresarial Sánchez & Asociados",
    template: "%s | E.C.E.S. Sánchez & Asociados",
  },
  description:
    "Asesoría contable, tributaria, laboral y financiera integral para empresas en Lima y todo el Perú. Más de 20 años de experiencia en SUNAT, SIRE, PLAME, SUNAFIL, constitución de empresas y defensa tributaria.",
  keywords: [
    "estudio contable Chorrillos",
    "estudio contable Lima",
    "asesoría tributaria Perú",
    "contador general Chorrillos",
    "contabilidad empresarial",
    "SIRE SUNAT",
    "constitución de empresas",
    "EIRL SAC SRL",
    "defensa tributaria SUNAT",
    "gestión laboral PLAME SUNAFIL",
    "auditoría contable y tributaria",
    "REMYPE OSCE INDECOPI",
    "E.C.E.S. Sánchez y Asociados",
  ],
  authors: [{ name: SITE_INFO.director }],
  creator: SITE_INFO.name,
  publisher: SITE_INFO.name,
  category: "business",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: SITE_URL,
    siteName: SITE_INFO.name,
    title: "E.C.E.S. | Estudio Contable Empresarial Sánchez & Asociados",
    description:
      "Soluciones contables, tributarias, laborales y societarias en Lima y provincias. Atención presencial en Chorrillos y online en español e inglés.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "E.C.E.S. Estudio Contable Empresarial Sánchez & Asociados",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "E.C.E.S. | Estudio Contable Empresarial Sánchez & Asociados",
    description:
      "Asesoría contable, tributaria, laboral y financiera integral para empresas en Lima y todo el Perú.",
    images: ["/logo.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.png" },
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/favicon.png",
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: SITE_INFO.name,
  alternateName: SITE_INFO.shortName,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/logo.png`,
  description:
    "Asesoría contable, tributaria, laboral, societaria y financiera para empresas en Lima y provincias.",
  telephone: "+51949730886",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Av. Ariosto Matellini N° 677, Ofic. 301, Urb. Nuevo Chorrillos",
    addressLocality: "Chorrillos",
    addressRegion: "Lima",
    addressCountry: "PE",
  },
  areaServed: {
    "@type": "Country",
    name: "Perú",
  },
  availableLanguage: ["Spanish", "English"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "22:00",
    },
  ],
  sameAs: [SITE_INFO.socials.facebook, SITE_INFO.socials.youtube],
  founder: {
    "@type": "Person",
    name: SITE_INFO.director,
    jobTitle: SITE_INFO.directorRole,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-PE"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
