import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Услуги — Alif Tech",
  description: "Консалтинг, разработка ПО, автоматизация бизнес-процессов и аутстаффинг. Комплексный IT-подход от Alif Tech.",
  openGraph: {
    title: "Услуги — Alif Tech",
    description: "Консалтинг, разработка ПО, автоматизация и аутстаффинг от Alif Tech.",
    url: "https://aliftech.tj/services",
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
