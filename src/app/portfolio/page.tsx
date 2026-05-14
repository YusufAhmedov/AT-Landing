"use client";

import { PageShell } from "@/components/ui/page-shell";
import { CinematicFooter } from "@/components/ui/motion-footer";
import Image from "next/image";

const PRODUCTS = {
  ru: [
    { name: "Alif Audit",   desc: "Помогает аудиторам хранить отчёты и проводить опросы. Полный аудит-трейл, цифровые подписи и встроенная аналитика.", tags: ["Mobile", "Backend", "Analytics"], img: "https://aliftech.tj/assets/Image1-ce404f1e.webp" },
    { name: "Freelance",    desc: "Облегчает процесс найма фрилансеров и выполнение проектов. Эскроу-платежи, встроенный чат и система рейтингов.", tags: ["Web", "Payments", "Mobile"], img: "https://aliftech.tj/assets/Image2-1588c261.webp" },
    { name: "Alif Muhlat",  desc: "Позволяет клиентам продлевать рассрочку, не выходя из дома. Интеграция с банками, мгновенное одобрение.", tags: ["Fintech", "Mobile", "API"], img: "https://aliftech.tj/assets/Image3-b030e7e3.webp" },
    { name: "SMS Gate",     desc: "Корпоративный шлюз для массовых и транзакционных SMS-рассылок с детальной аналитикой доставки.", tags: ["API", "Backend", "DevOps"], img: "https://aliftech.tj/assets/imgProject4-0d6bd600.webp" },
    { name: "BMS",          desc: "Система управления бизнес-процессами для крупных организаций. Модули HR, финансов и операций.", tags: ["ERP", "Web", "Backend"], img: "https://aliftech.tj/assets/imgProject5-e065f56d.webp" },
    { name: "Autocall",     desc: "Автоматизированная система обзвона для маркетинга и уведомлений с голосовыми сценариями.", tags: ["Telecom", "Backend", "AI"], img: "https://aliftech.tj/assets/imgProject6-7ee4d1ff.webp" },
    { name: "Dogovor",      desc: "Цифровое управление договорами и электронная подпись документов с соблюдением законодательства.", tags: ["Legal Tech", "Web", "E-Sign"], img: "https://aliftech.tj/assets/imgProject7-36e8cce9.webp" },
    { name: "Meeting Room", desc: "Бронирование переговорных комнат и управление встречами. Интеграция с Google Calendar и Outlook.", tags: ["SaaS", "Web", "Mobile"], img: "https://aliftech.tj/assets/imgProject8-7d2076af.webp" },
    { name: "Job Alif",     desc: "Платформа трудоустройства и найма для рынка Таджикистана. Резюме, вакансии, видео-интервью.", tags: ["HRTech", "Web", "Mobile"], img: "https://aliftech.tj/assets/imgProject9-ed852b59.webp" },
  ],
  en: [
    { name: "Alif Audit",   desc: "Helps auditors store reports and conduct surveys. Full audit trail, digital signatures, and built-in analytics.", tags: ["Mobile", "Backend", "Analytics"], img: "https://aliftech.tj/assets/Image1-ce404f1e.webp" },
    { name: "Freelance",    desc: "Simplifies hiring freelancers and managing projects. Escrow payments, built-in chat, and rating systems.", tags: ["Web", "Payments", "Mobile"], img: "https://aliftech.tj/assets/Image2-1588c261.webp" },
    { name: "Alif Muhlat",  desc: "Lets customers extend installment plans from home. Bank integrations and instant approval flows.", tags: ["Fintech", "Mobile", "API"], img: "https://aliftech.tj/assets/Image3-b030e7e3.webp" },
    { name: "SMS Gate",     desc: "Enterprise gateway for bulk and transactional SMS campaigns with detailed delivery analytics.", tags: ["API", "Backend", "DevOps"], img: "https://aliftech.tj/assets/imgProject4-0d6bd600.webp" },
    { name: "BMS",          desc: "Business management system for large-scale organizations with HR, finance, and operations modules.", tags: ["ERP", "Web", "Backend"], img: "https://aliftech.tj/assets/imgProject5-e065f56d.webp" },
    { name: "Autocall",     desc: "Automated calling system for marketing and notifications with voice scenario scripting.", tags: ["Telecom", "Backend", "AI"], img: "https://aliftech.tj/assets/imgProject6-7ee4d1ff.webp" },
    { name: "Dogovor",      desc: "Digital contract management and electronic document signing with legal compliance.", tags: ["Legal Tech", "Web", "E-Sign"], img: "https://aliftech.tj/assets/imgProject7-36e8cce9.webp" },
    { name: "Meeting Room", desc: "Conference room booking and meeting management. Integrates with Google Calendar and Outlook.", tags: ["SaaS", "Web", "Mobile"], img: "https://aliftech.tj/assets/imgProject8-7d2076af.webp" },
    { name: "Job Alif",     desc: "Employment and recruitment platform for the Tajikistan market. CVs, jobs, and video interviews.", tags: ["HRTech", "Web", "Mobile"], img: "https://aliftech.tj/assets/imgProject9-ed852b59.webp" },
  ],
};

const T = {
  ru: { badge: "Портфолио", heading: "Наши продукты", sub: "9 продуктов, которыми пользуются тысячи людей каждый день", cta: "Обсудить проект", ctaHeading: "Готовы создать свой продукт?", ctaSub: "Расскажите о задаче — мы предложим решение" },
  en: { badge: "Portfolio",  heading: "Our products",  sub: "9 products used by thousands of people every day",          cta: "Discuss a project", ctaHeading: "Ready to build your product?", ctaSub: "Tell us about your challenge — we'll propose a solution" },
};

export default function Portfolio() {
  return (
    <PageShell activeIndex={1}>
      {(lang) => {
        const t = T[lang];
        const products = PRODUCTS[lang];
        return (
          <>
            {/* Hero */}
            <div className="pt-32 pb-20">
              <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">{t.badge}</span>
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter text-white leading-[0.92]">
                  {t.heading}
                </h1>
                <p className="text-zinc-400 text-xl max-w-xl mt-4">{t.sub}</p>
              </div>
            </div>

            {/* Products Grid */}
            <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }} className="py-10">
              <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
                {products.map((p) => (
                  <div
                    key={p.name}
                    className="group relative overflow-hidden rounded-2xl border border-white/[0.07] hover:border-[#0046FD]/35 flex flex-col transition-all duration-500 cursor-pointer"
                    style={{ background: "rgba(255,255,255,0.03)" }}
                  >
                    <div className="relative overflow-hidden h-52 bg-zinc-900">
                      <Image
                        src={p.img}
                        alt={p.name}
                        width={400}
                        height={208}
                        className="w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    </div>
                    <div className="p-6 flex flex-col gap-2">
                      <h3 className="text-white text-xl font-semibold group-hover:text-[#80AAFF] transition-colors duration-300">
                        {p.name}
                      </h3>
                      <p className="text-zinc-500 text-sm leading-relaxed">{p.desc}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {p.tags.map((tag) => (
                          <span key={tag} className="text-[10px] font-semibold uppercase tracking-wide text-[#80AAFF] bg-[#0046FD]/10 px-2.5 py-1 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }} className="py-10">
              <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] px-10 py-12 text-center">
                <h2 className="text-3xl lg:text-4xl font-bold text-[#202D57]">{t.ctaHeading}</h2>
                <p className="text-zinc-500 mt-3 text-lg">{t.ctaSub}</p>
                <a
                  href="/contacts"
                  className="inline-flex items-center gap-2 mt-8 text-white font-semibold text-base px-10 py-4 rounded-xl hover:opacity-90 transition-opacity"
                  style={{ background: "#0046FD" }}
                >
                  {t.cta} →
                </a>
              </div>
            </div>

            <CinematicFooter lang={lang} />
          </>
        );
      }}
    </PageShell>
  );
}
