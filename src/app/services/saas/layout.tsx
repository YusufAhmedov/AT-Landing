import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SaaS разработка — Alif Tech",
  description:
    "Alif Tech создаёт облачные SaaS-продукты. 9 собственных продуктов в продакшне: Alif Audit, Freelance, Alif Muhlat, SMS Gate и другие.",
  openGraph: {
    title: "SaaS разработка — Alif Tech",
    description:
      "Строим масштабируемые SaaS-платформы с нуля. 9 собственных продуктов в продакшне.",
    url: "https://aliftech.tj/services/saas",
  },
};

export default function SaasLayout({ children }: { children: React.ReactNode }) {
  return children;
}
