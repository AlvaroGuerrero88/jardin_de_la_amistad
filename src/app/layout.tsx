import type { Metadata } from "next";
import { Figtree, Fredoka } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WhatsAppProvider } from "@/components/WhatsAppProvider";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const fredoka = Fredoka({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-fredoka" });

export const metadata: Metadata = {
  title: "Nido Jardín de la Amistad | Cuna y nido en Miraflores y Surquillo",
  description: "Cuna y nido para niños de 1 a 5 años en Miraflores y Surquillo, desde 1991. Aprendizaje activo a través del juego. Admisión 2027 abierta.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${figtree.variable} ${fredoka.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <WhatsAppProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <WhatsAppButton />
        </WhatsAppProvider>
      </body>
    </html>
  );
}
