"use client";

import { PageShell } from "@/components/ui/page-shell";
import { CinematicFooter } from "@/components/ui/motion-footer";
import Image from "next/image";

const PRODUCTS = {
  ru: [
    {
      name: "Alif Audit",
      desc: "Аудит отчёты и опросы с цифровыми подписями",
      tags: ["Mobile", "Analytics"],
      img: "https://aliftech.tj/assets/Image1-ce404f1e.webp",
    },
    {
      name: "Freelance",
      desc: "Платформа найма фрилансеров с эскроу-платежами",
      tags: ["Web", "Payments"],
      img: "https://aliftech.tj/assets/Image2-1588c261.webp",
    },
    {
      name: "Alif Muhlat",
      desc: "Продление рассрочки онлайн с мгновенным одобрением",
      tags: ["Fintech", "Mobile"],
      img: "https://aliftech.tj/assets/Image3-b030e7e3.webp",
    },
    {
      name: "SMS Gate",
      desc: "Шлюз для массовых и транзакционных SMS",
      tags: ["API", "DevOps"],
      img: "https://aliftech.tj/assets/imgProject4-0d6bd600.webp",
    },
    {
      name: "BMS",
      desc: "Управление бизнес-процессами для крупных организаций",
      tags: ["ERP", "Web"],
      img: "https://aliftech.tj/assets/imgProject5-e065f56d.webp",
    },
    {
      name: "Autocall",
      desc: "Автообзвон с голосовыми сценариями",
      tags: ["Telecom", "AI"],
      img: "https://aliftech.tj/assets/imgProject6-7ee4d1ff.webp",
    },
    {
      name: "Dogovor",
      desc: "Цифровые договора и электронная подпись",
      tags: ["Legal Tech", "E-Sign"],
      img: "https://aliftech.tj/assets/imgProject7-36e8cce9.webp",
    },
    {
      name: "Meeting Room",
      desc: "Бронирование переговорных с интеграцией календарей",
      tags: ["SaaS", "Mobile"],
      img: "https://aliftech.tj/assets/imgProject8-7d2076af.webp",
    },
    {
      name: "Job Alif",
      desc: "Трудоустройство и найм для рынка Таджикистана",
      tags: ["HRTech", "Web"],
      img: "https://aliftech.tj/assets/imgProject9-ed852b59.webp",
    },
  ],
  en: [
    {
      name: "Alif Audit",
      desc: "Audit reports and surveys with digital signatures",
      tags: ["Mobile", "Analytics"],
      img: "https://aliftech.tj/assets/Image1-ce404f1e.webp",
    },
    {
      name: "Freelance",
      desc: "Freelancer hiring platform with escrow payments",
      tags: ["Web", "Payments"],
      img: "https://aliftech.tj/assets/Image2-1588c261.webp",
    },
    {
      name: "Alif Muhlat",
      desc: "Online installment extension with instant approval",
      tags: ["Fintech", "Mobile"],
      img: "https://aliftech.tj/assets/Image3-b030e7e3.webp",
    },
    {
      name: "SMS Gate",
      desc: "Gateway for bulk and transactional SMS",
      tags: ["API", "DevOps"],
      img: "https://aliftech.tj/assets/imgProject4-0d6bd600.webp",
    },
    {
      name: "BMS",
      desc: "Business process management for large organisations",
      tags: ["ERP", "Web"],
      img: "https://aliftech.tj/assets/imgProject5-e065f56d.webp",
    },
    {
      name: "Autocall",
      desc: "Auto-calling with voice scenario scripting",
      tags: ["Telecom", "AI"],
      img: "https://aliftech.tj/assets/imgProject6-7ee4d1ff.webp",
    },
    {
      name: "Dogovor",
      desc: "Digital contracts and e-signatures",
      tags: ["Legal Tech", "E-Sign"],
      img: "https://aliftech.tj/assets/imgProject7-36e8cce9.webp",
    },
    {
      name: "Meeting Room",
      desc: "Room booking with calendar integrations",
      tags: ["SaaS", "Mobile"],
      img: "https://aliftech.tj/assets/imgProject8-7d2076af.webp",
    },
    {
      name: "Job Alif",
      desc: "Employment and recruitment for Tajikistan market",
      tags: ["HRTech", "Web"],
      img: "https://aliftech.tj/assets/imgProject9-ed852b59.webp",
    },
  ],
};

const STEPS = {
  ru: [
    {
      num: "01",
      title: "Оставьте заявку",
      desc: "Напишите нам — ответим за 2 часа и подберём продукт под вашу задачу",
    },
    {
      num: "02",
      title: "Живая демонстрация",
      desc: "Покажем продукт в реальной работе — вы видите всё до подписания договора",
    },
    {
      num: "03",
      title: "Запуск",
      desc: "Настраиваем под ваш бизнес и запускаем. Весь процесс — один рабочий день",
    },
    {
      num: "04",
      title: "Поддержка включена",
      desc: "Обновления и поддержка с первого дня — без доплат и лишних звонков",
    },
  ],
  en: [
    {
      num: "01",
      title: "Discovery",
      desc: "We study the business, define pain points and shape the product vision",
    },
    {
      num: "02",
      title: "Architecture",
      desc: "We design scalable microservice architecture built for growth",
    },
    {
      num: "03",
      title: "Development",
      desc: "Iterative Agile development, CI/CD, test coverage",
    },
    {
      num: "04",
      title: "Launch & growth",
      desc: "Release, analytics, A/B tests, support and scaling",
    },
  ],
};

const T = {
  ru: {
    heroBadge: "Облачные продукты",
    heroHeading: "Облачные продукты\nдля бизнеса",
    heroSub:
      "Наши продукты уже работают — подключайтесь и начните пользоваться сегодня.",
    stat1: "9 продуктов",
    stat2: "5 лет",
    stat3: "150k+ пользователей",
    approachBadge: "Подход",
    approachHeading: "Начните пользоваться за один день",
    productsBadge: "Наши продукты",
    productsHeading: "9 готовых SaaS-продуктов",
    productsSub: "9 готовых SaaS-продуктов — подключайтесь и пользуйтесь уже сегодня. Не нужно ждать разработки с нуля.",
    ctaHeading: "Хотите свой SaaS?",
    ctaSub: "Расскажите идею — мы поможем довести её до продукта",
    ctaBtn: "Обсудить проект →",
  },
  en: {
    heroBadge: "SaaS",
    heroHeading: "Cloud products\nfor business",
    heroSub:
      "We build scalable SaaS platforms from scratch. 9 own products — our portfolio",
    stat1: "9 products",
    stat2: "5 years",
    stat3: "150k+ users",
    approachBadge: "Approach",
    approachHeading: "How we build SaaS",
    productsBadge: "Our products",
    productsHeading: "9 SaaS products in production",
    productsSub: "Thousands of people use them daily",
    ctaHeading: "Want your own SaaS?",
    ctaSub: "Share your idea — we'll help turn it into a product",
    ctaBtn: "Discuss a project →",
  },
};

export default function SaasPage() {
  return (
    <PageShell activeIndex={2}>
      {(lang) => {
        const t = T[lang];
        const steps = STEPS[lang];
        const products = PRODUCTS[lang];

        return (
          <>
            {/* ── Hero ── */}
            <section className="pt-32 pb-20">
              <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
                  <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">
                    {t.heroBadge}
                  </span>
                </div>

                <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter text-white leading-[0.92] whitespace-pre-line">
                  {t.heroHeading}
                </h1>

                <p className="text-zinc-400 text-xl max-w-xl mt-4">{t.heroSub}</p>

                {/* Stats row */}
                <div className="flex flex-wrap gap-12 mt-10">
                  {[t.stat1, t.stat2, t.stat3].map((stat) => (
                    <div key={stat} className="flex flex-col gap-1">
                      <span className="text-white text-2xl font-bold">{stat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── What We Do ── */}
            <section>
              <div
                style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}
                className="py-10"
              >
                <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] px-10 py-12">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#0046FD]/20 bg-[#EFF6FF] px-4 py-1.5 mb-5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0046FD]" />
                    <span className="text-[#0046FD] text-xs font-semibold uppercase tracking-wider">
                      {t.approachBadge}
                    </span>
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-[#202D57] mb-10">
                    {t.approachHeading}
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-8">
                    {steps.map((step) => (
                      <div key={step.num} className="flex flex-col gap-3">
                        <span className="text-[56px] font-black text-[#0046FD]/8 select-none leading-none">
                          {step.num}
                        </span>
                        <h3 className="text-xl font-bold text-[#202D57] -mt-3">
                          {step.title}
                        </h3>
                        <p className="text-[#475569] text-sm leading-relaxed">{step.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ── Our Products ── */}
            <section>
              <div
                style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}
                className="py-10"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">
                    {t.productsBadge}
                  </span>
                </div>

                <h2 className="text-4xl font-bold text-white mb-3">{t.productsHeading}</h2>
                <p className="text-zinc-400 mb-10">{t.productsSub}</p>

                <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
                  {products.map((p) => (
                    <div
                      key={p.name}
                      className="group relative overflow-hidden rounded-2xl border border-white/[0.07] hover:border-[#0046FD]/35 flex flex-col transition-all duration-500 cursor-pointer"
                      style={{ background: "rgba(255,255,255,0.03)" }}
                    >
                      <div className="relative overflow-hidden h-48 bg-zinc-900">
                        <Image
                          src={p.img}
                          alt={p.name}
                          width={400}
                          height={192}
                          className="w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-700"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                      </div>

                      <div className="p-6 flex flex-col gap-2">
                        <h3 className="text-white text-lg font-semibold group-hover:text-[#80AAFF] transition-colors duration-300">
                          {p.name}
                        </h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">{p.desc}</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {p.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-semibold uppercase tracking-wide text-[#80AAFF] bg-[#0046FD]/10 px-2.5 py-1 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── CTA ── */}
            <section>
              <div
                style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}
                className="py-10"
              >
                <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] px-10 py-12 text-center">
                  <h2 className="text-3xl lg:text-4xl font-bold text-[#202D57]">
                    {t.ctaHeading}
                  </h2>
                  <p className="text-zinc-500 mt-3 text-lg">{t.ctaSub}</p>
                  <a
                    href="/contacts"
                    className="inline-flex items-center gap-2 mt-8 text-white font-semibold text-base px-10 py-4 rounded-xl hover:opacity-90 transition-opacity"
                    style={{ background: "#0046FD" }}
                  >
                    {t.ctaBtn}
                  </a>
                </div>
              </div>
            </section>

            <CinematicFooter lang={lang} />
          </>
        );
      }}
    </PageShell>
  );
}
