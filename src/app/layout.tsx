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

const SITE_URL = "https://holybarberaveiro.pt";
const SOCIAL_IMAGE = "/images/barbearia/barbearia-principal.jpg";
const SOCIAL_IMAGE_ALT = "Interior da Holy BarberShop, na Rua Eça de Queiroz, em Aveiro";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Holy BarberShop",
  title: {
    default: "Barbearia em Aveiro | Holy BarberShop",
    template: "%s | Holy BarberShop",
  },
  description:
    "A Holy BarberShop é uma barbearia em Aveiro, na Rua Eça de Queiroz, 37. Consulta os preços de cortes, fade, barba e sobrancelhas e marca online.",
  keywords: [
    "barbearia em Aveiro",
    "barbeiro em Aveiro",
    "corte de cabelo Aveiro",
    "corte fade Aveiro",
    "corte masculino Aveiro",
    "barba Aveiro",
    "sobrancelhas Aveiro",
    "Holy BarberShop",
    "Rua Eça de Queiroz 37",
  ],
  authors: [{ name: "Holy BarberShop" }],
  creator: "Holy BarberShop",
  publisher: "Holy BarberShop",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/logo.jpg", type: "image/jpeg" }],
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "/",
    siteName: "Holy BarberShop",
    title: "Barbearia em Aveiro | Holy BarberShop",
    description:
      "Cortes de cabelo, fade, barba e sobrancelhas na Holy BarberShop. Estamos na Rua Eça de Queiroz, 37, em Aveiro. Marca a tua visita online.",
    images: [
      {
        url: SOCIAL_IMAGE,
        alt: SOCIAL_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Barbearia em Aveiro | Holy BarberShop",
    description:
      "Cortes, fade e barba na Holy BarberShop, na Rua Eça de Queiroz, 37, em Aveiro. Marca online.",
    images: [SOCIAL_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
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
