"use client";

import Image from "next/image";
import { PageShell } from "@/components/ui/page-shell";
import { CinematicFooter } from "@/components/ui/motion-footer";

// ── DATA ─────────────────────────────────────────────────────────────────────

const PROCESS_STEPS = {
  ru: [
    {
      num: "01",
      title: "Брифинг",
      desc: "Изучаем задачу, формируем ТЗ и план",
    },
    {
      num: "02",
      title: "Дизайн",
      desc: "UX-исследование, прототипы, UI в Figma",
    },
    {
      num: "03",
      title: "Разработка",
      desc: "Agile спринты, ежедневные стендапы, демо каждые 2 недели",
    },
    {
      num: "04",
      title: "QA и тестирование",
      desc: "Нагрузочное, функциональное и регрессионное тестирование",
    },
    {
      num: "05",
      title: "Запуск и поддержка",
      desc: "Деплой, мониторинг, SLA-поддержка 24/7",
    },
  ],
  en: [
    {
      num: "01",
      title: "Briefing",
      desc: "We study the task, form specs and a plan",
    },
    {
      num: "02",
      title: "Design",
      desc: "UX research, prototypes, UI in Figma",
    },
    {
      num: "03",
      title: "Development",
      desc: "Agile sprints, daily standups, demo every 2 weeks",
    },
    {
      num: "04",
      title: "QA & testing",
      desc: "Load, functional and regression testing",
    },
    {
      num: "05",
      title: "Launch & support",
      desc: "Deploy, monitoring, 24/7 SLA support",
    },
  ],
};

const PORTFOLIO_PROJECTS = [
  {
    name: "Alif Audit",
    tags: ["Mobile", "Backend"],
    img: "https://aliftech.tj/assets/Image1-ce404f1e.webp",
    descRu: "Платформа аудита для внутреннего аудиторского департамента Alif Bank",
    descEn: "Audit platform for Alif Bank's internal audit department",
  },
  {
    name: "Alif Muhlat",
    tags: ["Fintech", "Mobile"],
    img: "https://aliftech.tj/assets/Image3-b030e7e3.webp",
    descRu: "Мобильное приложение продления рассрочки для клиентов Alif",
    descEn: "Installment extension mobile app for Alif customers",
  },
  {
    name: "BMS",
    tags: ["ERP", "Web"],
    img: "https://aliftech.tj/assets/imgProject5-e065f56d.webp",
    descRu: "Корпоративная система управления бизнес-процессами",
    descEn: "Corporate business process management system",
  },
  {
    name: "Dogovor",
    tags: ["Legal Tech", "E-Sign"],
    img: "https://aliftech.tj/assets/imgProject7-36e8cce9.webp",
    descRu: "Система цифрового документооборота и электронной подписи",
    descEn: "Digital document flow and e-signature system",
  },
  {
    name: "Meeting Room",
    tags: ["SaaS", "Mobile"],
    img: "https://aliftech.tj/assets/imgProject8-7d2076af.webp",
    descRu: "Система бронирования переговорных комнат",
    descEn: "Conference room booking system",
  },
  {
    name: "Job Alif",
    tags: ["HRTech", "Web"],
    img: "https://aliftech.tj/assets/imgProject9-ed852b59.webp",
    descRu: "HR-платформа для рынка труда Таджикистана",
    descEn: "HR platform for Tajikistan's labour market",
  },
];

const SUCCESS_CASES = {
  ru: [
    {
      icon: "check",
      title: "Alif Bank — Система отчётности",
      tags: ["Enterprise", "8 месяцев"],
      metric: "3× быстрее",
      desc: "Разработали внутреннюю систему финансовой отчётности. Сократили время формирования отчётов с 3 дней до 2 часов.",
    },
    {
      icon: "check",
      title: "Freelance — Маркетплейс",
      tags: ["Platform", "6 месяцев"],
      metric: "15K+ пользователей",
      desc: "C нуля спроектировали и запустили маркетплейс фрилансеров. За 3 месяца после запуска привлекли 15 000 пользователей.",
    },
    {
      icon: "check",
      title: "Job Alif — HR-платформа",
      tags: ["HRTech", "4 месяца"],
      metric: "5K+ вакансий",
      desc: "Запустили платформу для найма — первую такого рода в Таджикистане. 5 000+ активных вакансий за первый квартал.",
    },
  ],
  en: [
    {
      icon: "check",
      title: "Alif Bank — Reporting System",
      tags: ["Enterprise", "8 months"],
      metric: "3× faster",
      desc: "Built an internal financial reporting system. Reduced report generation time from 3 days to 2 hours.",
    },
    {
      icon: "check",
      title: "Freelance — Marketplace",
      tags: ["Platform", "6 months"],
      metric: "15K+ users",
      desc: "Designed and launched a freelancer marketplace from scratch. Attracted 15,000 users within 3 months of launch.",
    },
    {
      icon: "check",
      title: "Job Alif — HR Platform",
      tags: ["HRTech", "4 months"],
      metric: "5K+ jobs",
      desc: "Launched the first-of-its-kind recruitment platform in Tajikistan. 5,000+ active jobs in the first quarter.",
    },
  ],
};

const T = {
  ru: {
    heroBadge: "Разработка",
    heroH1Line1: "Заказная",
    heroH1Line2: "разработка",
    heroSub:
      "Строим цифровые продукты по вашим требованиям — от MVP до enterprise-решений",
    stat1: "25+ проектов",
    stat2: "5 лет опыта",
    stat3: "3 месяца до MVP",
    processBadge: "Процесс",
    processH2: "Как мы работаем",
    portfolioBadge: "Портфолио",
    portfolioH2: "Проекты, которыми мы гордимся",
    casesBadge: "Кейсы",
    casesH2: "Успешные кейсы",
    ctaH2: "Есть проект в голове?",
    ctaSub: "Опишите задачу — мы оценим и предложим план",
    ctaPrimary: "Обсудить проект →",
    ctaSecondary: "← Все услуги",
  },
  en: {
    heroBadge: "Development",
    heroH1Line1: "Custom",
    heroH1Line2: "Development",
    heroSub:
      "We build digital products to your requirements — from MVP to enterprise solutions",
    stat1: "25+ projects",
    stat2: "5 years experience",
    stat3: "3 months to MVP",
    processBadge: "Process",
    processH2: "How we work",
    portfolioBadge: "Portfolio",
    portfolioH2: "Projects we're proud of",
    casesBadge: "Cases",
    casesH2: "Success cases",
    ctaH2: "Got a project in mind?",
    ctaSub: "Describe your challenge — we'll estimate and propose a plan",
    ctaPrimary: "Discuss a project →",
    ctaSecondary: "← All services",
  },
};

// ── COMPONENTS ────────────────────────────────────────────────────────────────

function CheckIcon() {
  return (
    <svg
      className="w-5 h-5 text-[#0046FD]"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
    </svg>
  );
}

// ── PAGE ──────────────────────────────────────────────────────────────────────

export default function CustomDevelopmentPage() {
  return (
    <PageShell activeIndex={2}>
      {(lang) => {
        const t = T[lang];
        const steps = PROCESS_STEPS[lang];
        const cases = SUCCESS_CASES[lang];

        return (
          <>
            {/* ── 1. HERO ─────────────────────────────────────────────────── */}
            <section className="pt-32 pb-20">
              <div
                style={{
                  width: "85%",
                  maxWidth: "1400px",
                  margin: "0 auto",
                }}
              >
                {/* Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">
                    {t.heroBadge}
                  </span>
                </div>

                {/* Heading */}
                <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter text-white leading-[0.92]">
                  {t.heroH1Line1}
                  <br />
                  {t.heroH1Line2}
                </h1>

                {/* Sub */}
                <p className="text-zinc-400 text-xl max-w-xl mt-4">
                  {t.heroSub}
                </p>

                {/* Stats row */}
                <div className="flex gap-12 mt-10 flex-wrap">
                  {[t.stat1, t.stat2, t.stat3].map((stat) => (
                    <div key={stat} className="flex flex-col gap-1">
                      <span className="text-2xl font-bold text-white">
                        {stat.split(" ")[0]}
                      </span>
                      <span className="text-zinc-400 text-sm">
                        {stat.split(" ").slice(1).join(" ")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── 2. PROCESS ──────────────────────────────────────────────── */}
            <section>
              <div
                style={{
                  width: "85%",
                  maxWidth: "1400px",
                  margin: "0 auto",
                }}
                className="py-10"
              >
                <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] px-10 py-12">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#0046FD]/20 bg-[#EFF6FF] px-4 py-1.5 mb-5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0046FD]" />
                    <span className="text-[#0046FD] text-xs font-semibold uppercase tracking-wider">
                      {t.processBadge}
                    </span>
                  </div>

                  {/* Heading */}
                  <h2 className="text-4xl lg:text-5xl font-bold text-[#202D57] mb-10">
                    {t.processH2}
                  </h2>

                  {/* Steps */}
                  <div className="space-y-6">
                    {steps.map((step, i) => (
                      <div
                        key={step.num}
                        className={`flex items-start gap-6 pb-6 ${
                          i < steps.length - 1
                            ? "border-b border-gray-100"
                            : ""
                        }`}
                      >
                        {/* Step number */}
                        <span className="text-[56px] font-black leading-none select-none text-[#0046FD]/10 flex-shrink-0 w-16 text-center">
                          {step.num}
                        </span>

                        {/* Content */}
                        <div className="pt-2">
                          <h3 className="text-lg font-bold text-[#202D57] mb-1">
                            {step.title}
                          </h3>
                          <p className="text-[#475569] text-sm leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ── 3. PORTFOLIO ────────────────────────────────────────────── */}
            <section>
              <div
                style={{
                  width: "85%",
                  maxWidth: "1400px",
                  margin: "0 auto",
                }}
                className="py-10"
              >
                {/* Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">
                    {t.portfolioBadge}
                  </span>
                </div>

                {/* Heading */}
                <h2 className="text-4xl font-bold text-white mb-10">
                  {t.portfolioH2}
                </h2>

                {/* Grid */}
                <div className="grid lg:grid-cols-3 gap-6">
                  {PORTFOLIO_PROJECTS.map((project) => (
                    <div
                      key={project.name}
                      className="group relative rounded-2xl overflow-hidden border border-white/[0.07] hover:border-[#0046FD]/35 transition-all duration-300"
                      style={{ background: "rgba(255,255,255,0.03)" }}
                    >
                      {/* Image block */}
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={project.img}
                          alt={project.name}
                          width={400}
                          height={192}
                          className="w-full h-full object-cover"
                          unoptimized
                        />
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent" />
                        {/* Tags on top of image */}
                        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-semibold uppercase tracking-wide text-[#80AAFF] bg-[#0046FD]/10 border border-[#0046FD]/20 px-2.5 py-1 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Content block */}
                      <div className="p-6">
                        <h3 className="text-white text-lg font-semibold group-hover:text-[#80AAFF] transition-colors duration-300 mb-2">
                          {project.name}
                        </h3>
                        <p className="text-zinc-400 text-sm leading-relaxed">
                          {lang === "ru" ? project.descRu : project.descEn}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── 4. SUCCESS CASES ────────────────────────────────────────── */}
            <section>
              <div
                style={{
                  width: "85%",
                  maxWidth: "1400px",
                  margin: "0 auto",
                }}
                className="py-10"
              >
                <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] px-10 py-12">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#0046FD]/20 bg-[#EFF6FF] px-4 py-1.5 mb-5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0046FD]" />
                    <span className="text-[#0046FD] text-xs font-semibold uppercase tracking-wider">
                      {t.casesBadge}
                    </span>
                  </div>

                  {/* Heading */}
                  <h2 className="text-4xl lg:text-5xl font-bold text-[#202D57] mb-10">
                    {t.casesH2}
                  </h2>

                  {/* Cards grid */}
                  <div className="grid lg:grid-cols-3 gap-6">
                    {cases.map((c) => (
                      <div
                        key={c.title}
                        className="rounded-2xl border border-gray-100 p-8 flex flex-col gap-4"
                      >
                        {/* Icon */}
                        <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] flex items-center justify-center flex-shrink-0">
                          <CheckIcon />
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-bold text-[#202D57] leading-snug">
                          {c.title}
                        </h3>

                        {/* Tags row */}
                        <div className="flex flex-wrap gap-2">
                          {c.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-semibold uppercase tracking-wide text-[#475569] border border-gray-200 px-2.5 py-1 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Metric */}
                        <div className="text-2xl font-black text-[#0046FD]">
                          {c.metric}
                        </div>

                        {/* Description */}
                        <p className="text-[#475569] text-sm leading-relaxed">
                          {c.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ── 5. CTA ──────────────────────────────────────────────────── */}
            <section>
              <div
                style={{
                  width: "85%",
                  maxWidth: "1400px",
                  margin: "0 auto",
                }}
                className="py-10"
              >
                <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] px-10 py-12">
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                      <h2 className="text-4xl lg:text-5xl font-bold text-[#202D57]">
                        {t.ctaH2}
                      </h2>
                      <p className="text-[#475569] mt-4 text-base leading-relaxed">
                        {t.ctaSub}
                      </p>
                    </div>
                    <div className="flex flex-col gap-4">
                      <a
                        href="/contacts"
                        className="inline-flex items-center justify-center gap-2 bg-[#0046FD] text-white font-bold text-base px-8 py-4 rounded-xl hover:bg-[#0035C0] transition-colors"
                      >
                        {t.ctaPrimary}
                      </a>
                      <a
                        href="/services"
                        className="inline-flex items-center justify-center gap-2 border border-[#0046FD] text-[#0046FD] font-bold text-base px-8 py-4 rounded-xl hover:bg-[#EFF6FF] transition-colors"
                      >
                        {t.ctaSecondary}
                      </a>
                    </div>
                  </div>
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
