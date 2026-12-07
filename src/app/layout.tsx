import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WhatsAppProvider } from "@/components/WhatsAppProvider";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";
import { SEDES } from "@/lib/whatsapp";
import { GOOGLE_VERIFICATION, SHORT_NAME, SITE_NAME, SITE_URL, organizationJsonLd, pageMetadata, sedeJsonLd } from "@/lib/site";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: "Nido en Miraflores y Surquillo | Jardín de la Amistad",
    description: "Cuna y nido de 1 a 5 años en Miraflores y Surquillo. Aprendizaje activo a través del juego y preparación para primaria. Admisión 2027 abierta.",
    path: "/",
    absoluteTitle: true,
  }),
  title: { default: "Nido en Miraflores y Surquillo | Jardín de la Amistad", template: `%s | ${SHORT_NAME}` },
  applicationName: SITE_NAME,
  formatDetection: { telephone: false },
  // PNG cuadrados de la estrellita en los tamaños que pide Google (múltiplos de 48 px).
  icons: {
    icon: [
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  verification: GOOGLE_VERIFICATION ? { google: GOOGLE_VERIFICATION } : undefined,
};

export const viewport: Viewport = { themeColor: "#FFF6D6" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={outfit.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <JsonLd data={[organizationJsonLd(), ...SEDES.map(sedeJsonLd)]} />
        <WhatsAppProvider>
          <Navbar />
          <main className="min-h-screen overflow-x-clip">{children}</main>
          <Footer />
          <WhatsAppButton />
        </WhatsAppProvider>
        <Analytics />
      </body>
    </html>
  );
}
