import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Аутстаффинг — Alif Tech",
  description:
    "IT-аутстаффинг от Alif Tech: разработчики, DevOps, дизайнеры, QA. Старт за 5 дней. 150+ специалистов в Таджикистане и Узбекистане.",
  openGraph: {
    title: "Аутстаффинг — Alif Tech",
    description:
      "IT-аутстаффинг от Alif Tech: разработчики, DevOps, дизайнеры, QA. Старт за 5 дней. 150+ специалистов в Таджикистане и Узбекистане.",
    url: "https://aliftech.tj/services/outstaffing",
  },
};

export default function OutstaffingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
