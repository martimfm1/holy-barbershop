import type { Metadata, Viewport } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://holybarberaveiro.pt"),
  title: {
    default: "Holy BarberShop | Barbearia em Aveiro",
    template: "%s | Holy BarberShop",
  },
  description:
    "Mais do que um corte. Uma experiência. Descobre a Holy BarberShop na Rua Eça de Queiroz, em Aveiro, consulta serviços e preços e marca online.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "/",
    siteName: "Holy BarberShop",
    title: "Holy BarberShop | Barbearia em Aveiro",
    description:
      "Marca a tua visita à Holy BarberShop. Cortes, barba e cuidado ao detalhe no centro de Aveiro.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Holy BarberShop | Barbearia em Aveiro",
    description:
      "Mais do que um corte. Uma experiência. Marca online na Holy BarberShop, em Aveiro.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F9F8F8",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT">
      <body className={spaceGrotesk.variable + " " + dmSans.variable}>
        {children}
      </body>
    </html>
  );
}
