import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Портфолио — Alif Tech",
  description: "9 IT-продуктов Alif Tech, которыми пользуются тысячи людей каждый день: Alif Audit, Freelance, Alif Muhlat, SMS Gate и другие.",
  openGraph: {
    title: "Портфолио — Alif Tech",
    description: "9 IT-продуктов Alif Tech — от финтех-решений до HR-платформ.",
    url: "https://aliftech.tj/portfolio",
  },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
