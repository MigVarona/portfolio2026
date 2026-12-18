import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: [
    {
      path: "../assets/fonts/inter-300.woff",
      weight: "300",
      style: "normal",
    },
    {
      path: "../assets/fonts/inter-700.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wearecapa.es"),
  alternates: {
    canonical: "/",
  },
  title: "WEARECAPA | Desarrollo web, apps, SaaS y producto digital",
  description:
    "Consultoría de producto digital. Diseño y desarrollo webs, apps, SaaS, dashboards a medida e integraciones con IA para empresas que necesitan producto real, no solo una web bonita.",
  openGraph: {
    title: "WEARECAPA | Desarrollo web, apps, SaaS y producto digital",
    description:
      "Consultoría de producto digital. Diseño y desarrollo webs, apps, SaaS, dashboards a medida e integraciones con IA para empresas que necesitan producto real, no solo una web bonita.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WEARECAPA | Desarrollo web, apps, SaaS y producto digital",
    description:
      "Consultoría de producto digital. Diseño y desarrollo webs, apps, SaaS, dashboards a medida e integraciones con IA para empresas que necesitan producto real, no solo una web bonita.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "WEARECAPA",
  url: "https://www.wearecapa.es",
  email: "hola@wearecapa.es",
  telephone: "+34652592293",
  sameAs: ["https://es.linkedin.com/company/wearecapa-es"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body>{children}</body>
      <GoogleAnalytics gaId="G-WV9NX470NX" />
    </html>
  );
}
