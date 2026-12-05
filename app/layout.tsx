import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Estúdio de temas — Documento",
  description: "Dez temas visuais para documentos digitais, do institucional ao expressivo.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
