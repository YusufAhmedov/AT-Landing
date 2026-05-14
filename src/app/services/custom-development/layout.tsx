import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Заказная разработка — Alif Tech",
  description:
    "Полный цикл разработки от MVP до enterprise. Alif Tech — ваш технический партнёр в Центральной Азии.",
  openGraph: {
    title: "Заказная разработка — Alif Tech",
    description:
      "Полный цикл разработки от MVP до enterprise. Alif Tech — ваш технический партнёр в Центральной Азии.",
    url: "https://aliftech.tj/services/custom-development",
  },
};

export default function CustomDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
