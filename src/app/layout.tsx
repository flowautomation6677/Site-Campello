import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Campello Guimarães | Engenharia e Serviços de Climatização",
  description: "Especialistas em fabricação e montagem de dutos e acessórios para ar condicionado, ventilação e exaustão mecânica, com mais de 15 anos no mercado.",
  openGraph: {
    title: "Campello Guimarães | Engenharia e Serviços de Climatização",
    description: "Especialistas em fabricação e montagem de dutos e acessórios para ar condicionado, ventilação e exaustão mecânica.",
    type: "website",
    locale: "pt_BR",
    siteName: "Campello Guimarães",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
