import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "О компании — Alif Tech",
  description: "Alif Tech — инновационная IT-компания из Таджикистана. 250+ специалистов, 25+ собственных продуктов, офисы в Душанбе и Худжанде.",
  openGraph: {
    title: "О компании — Alif Tech",
    description: "Alif Tech — инновационная IT-компания из Таджикистана. 250+ специалистов, 25+ собственных продуктов.",
    url: "https://aliftech.tj/about",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
