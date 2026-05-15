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
  metadataBase: new URL('https://www.campelloguimaraes.com.br'),
  title: {
    default: "Campello Guimarães | Engenharia e Serviços de Climatização",
    template: "%s | Campello Guimarães"
  },
  description: "Especialistas em fabricação e montagem de dutos e acessórios para ar condicionado, ventilação e exaustão mecânica, com mais de 15 anos no mercado.",
  keywords: ["Ar Condicionado Central", "Dutos de Ar", "Climatização", "Exaustão Mecânica", "Ventilação", "Engenharia Térmica", "Instalação de Ar Condicionado", "Campello Guimarães"],
  authors: [{ name: "Campello Guimarães" }],
  creator: "Campello Guimarães",
  publisher: "Campello Guimarães",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Campello Guimarães | Engenharia e Serviços de Climatização",
    description: "Especialistas em fabricação e montagem de dutos e acessórios para ar condicionado, ventilação e exaustão mecânica.",
    url: 'https://www.campelloguimaraes.com.br',
    siteName: 'Campello Guimarães',
    locale: 'pt_BR',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://www.campelloguimaraes.com.br',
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
      <head>
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "wmip7uccf3");
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
