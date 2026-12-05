import type { Metadata } from "next";
import { ThemeStudio } from "./theme-studio";

export const metadata: Metadata = {
  title: "Estúdio de temas — Documento",
  description: "Explore e aplique dez direções visuais a um documento digital.",
};

export default function Home() {
  return <ThemeStudio />;
}
