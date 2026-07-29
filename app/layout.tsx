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
  title: "WEARECAPA | Desarrollo web, SaaS y producto digital en Madrid",
  description:
    "Consultoría de producto digital en Madrid. Desarrollamos webs, SaaS, dashboards a medida e integraciones con IA para empresas que necesitan producto real, no solo una web bonita.",
  openGraph: {
    title: "WEARECAPA | Desarrollo web, SaaS y producto digital en Madrid",
    description:
      "Consultoría de producto digital en Madrid. Desarrollamos webs, SaaS, dashboards a medida e integraciones con IA para empresas que necesitan producto real, no solo una web bonita.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WEARECAPA | Desarrollo web, SaaS y producto digital en Madrid",
    description:
      "Consultoría de producto digital en Madrid. Desarrollamos webs, SaaS, dashboards a medida e integraciones con IA para empresas que necesitan producto real, no solo una web bonita.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body>{children}</body>
      <GoogleAnalytics gaId="G-WV9NX470NX" />
    </html>
  );
}
