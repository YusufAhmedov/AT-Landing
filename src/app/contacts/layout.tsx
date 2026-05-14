import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Контакты — Alif Tech",
  description: "Свяжитесь с Alif Tech: офисы в Душанбе и Худжанде, телефон +992 888 88 28 82, email partners@aliftech.net.",
  openGraph: {
    title: "Контакты — Alif Tech",
    description: "Офисы в Душанбе и Худжанде. Ответим в течение 24 часов.",
    url: "https://aliftech.tj/contacts",
  },
};

export default function ContactsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
