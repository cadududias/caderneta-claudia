import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { RegistrarSW } from "@/components/registrar-sw";
import "./globals.css";

export const metadata: Metadata = {
  title: "Caderneta da Cláudia",
  description: "Controle financeiro da família da Cláudia",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "Financas",
  },
  icons: { apple: "/icons/icon-192.png" },
};

export const viewport: Viewport = {
  themeColor: "#6D4C41",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <Suspense fallback={null}>
          <RegistrarSW />
        </Suspense>
      </body>
    </html>
  );
}
