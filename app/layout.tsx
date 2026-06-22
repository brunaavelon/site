import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bruna Morone Enfermeira | Tratamento de Feridas em Juiz de Fora | Atendimento Domiciliar",
  description: "Enfermeira especialista em tratamento de feridas, escaras, pé diabético, lesão por pressão e laserterapia em Juiz de Fora. Atendimento domiciliar e em consultório. Técnica e cuidado especializado.",
  icons: {
    icon: "/assets/logo-mark.png",
    shortcut: "/assets/logo-mark.png",
    apple: "/assets/logo-mark.png",
  },
  openGraph: {
    title: "Bruna Morone Enfermeira | Tratamento de Feridas em Juiz de Fora",
    description: "Enfermeira especialista em tratamento de feridas, escaras, pé diabético, lesão por pressão e laserterapia em Juiz de Fora. Atendimento domiciliar e em consultório.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Nunito+Sans:wght@400;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

