"use client";

import { PageShell } from "@/components/ui/page-shell";
import { CinematicFooter } from "@/components/ui/motion-footer";
import Image from "next/image";

/* ─────────────────────────────────────────────
   Role cards
───────────────────────────────────────────── */
interface RoleCard {
  iconBg: string;
  iconColor: string;
  titleRu: string;
  titleEn: string;
  descRu: string;
  descEn: string;
  icon: React.ReactNode;
}

const ROLES: RoleCard[] = [
  {
    iconBg: "#EFF6FF",
    iconColor: "#0046FD",
    titleRu: "Frontend",
    titleEn: "Frontend",
    descRu: "React, Vue, Next.js, Angular",
    descEn: "React, Vue, Next.js, Angular",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    iconBg: "#EFF6FF",
    iconColor: "#0046FD",
    titleRu: "Backend",
    titleEn: "Backend",
    descRu: "Go, Python, Laravel, .NET, Node.js",
    descEn: "Go, Python, Laravel, .NET, Node.js",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    ),
  },
  {
    iconBg: "#F0FDF4",
    iconColor: "#16A34A",
    titleRu: "Mobile",
    titleEn: "Mobile",
    descRu: "iOS/Swift, Android/Kotlin, Flutter",
    descEn: "iOS/Swift, Android/Kotlin, Flutter",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    iconBg: "#FEF3C7",
    iconColor: "#D97706",
    titleRu: "DevOps",
    titleEn: "DevOps",
    descRu: "Docker, K8s, CI/CD, AWS, GCP",
    descEn: "Docker, K8s, CI/CD, AWS, GCP",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
  },
  {
    iconBg: "#FDF2F8",
    iconColor: "#9333EA",
    titleRu: "UX/UI Design",
    titleEn: "UX/UI Design",
    descRu: "Figma, Sketch, Miro, Prototyping",
    descEn: "Figma, Sketch, Miro, Prototyping",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
  },
  {
    iconBg: "#FFF1F2",
    iconColor: "#E11D48",
    titleRu: "QA Engineer",
    titleEn: "QA Engineer",
    descRu: "Manual, Automation, Selenium, Cypress",
    descEn: "Manual, Automation, Selenium, Cypress",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
  {
    iconBg: "#EFF6FF",
    iconColor: "#0046FD",
    titleRu: "Data / AI",
    titleEn: "Data / AI",
    descRu: "Python, TensorFlow, ML, Analytics",
    descEn: "Python, TensorFlow, ML, Analytics",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    iconBg: "#F0FDF4",
    iconColor: "#16A34A",
    titleRu: "Project Manager",
    titleEn: "Project Manager",
    descRu: "Scrum, Kanban, Jira, Confluence",
    descEn: "Scrum, Kanban, Jira, Confluence",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
];

/* ─────────────────────────────────────────────
   How it works — steps
───────────────────────────────────────────── */
const STEPS = {
  ru: [
    {
      num: "01",
      title: "Брифинг",
      desc: "Рассказываете о задаче, стеке и сроках",
    },
    {
      num: "02",
      title: "Подбор",
      desc: "Предлагаем кандидатов за 2–3 дня",
    },
    {
      num: "03",
      title: "Знакомство",
      desc: "Проводите интервью и выбираете нужных",
    },
    {
      num: "04",
      title: "Старт",
      desc: "Специалист подключается к проекту",
    },
  ],
  en: [
    {
      num: "01",
      title: "Brief",
      desc: "Tell us about the task, stack and timeline",
    },
    {
      num: "02",
      title: "Selection",
      desc: "We propose candidates within 2–3 days",
    },
    {
      num: "03",
      title: "Interview",
      desc: "You interview and choose who you need",
    },
    {
      num: "04",
      title: "Start",
      desc: "Specialist joins your project",
    },
  ],
};

/* ─────────────────────────────────────────────
   Success cases
───────────────────────────────────────────── */
const CASES = {
  ru: [
    {
      company: "Банковский сектор",
      title: "Команда из 8 разработчиков",
      desc: "Предоставили команду Go/React разработчиков для цифровизации внутренних банковских процессов. Проект завершён досрочно на 3 недели.",
      metric: "8",
      metricLabel: "разработчиков",
    },
    {
      company: "Логистика",
      title: "DevOps-инженер на 6 месяцев",
      desc: "Предоставили senior DevOps-инженера для выстраивания CI/CD пайплайнов и перехода на Kubernetes. Time-to-deploy сократился с 2 часов до 7 минут.",
      metric: "7 мин",
      metricLabel: "деплой вместо 2 часов",
    },
    {
      company: "EdTech стартап",
      title: "Flutter-команда мобильной разработки",
      desc: "Усилили мобильную команду стартапа 3 Flutter-разработчиками. Ускорили выпуск новых фич на 40%. Приложение вышло в App Store за 2 месяца.",
      metric: "40%",
      metricLabel: "быстрее выпуск фич",
    },
  ],
  en: [
    {
      company: "Banking sector",
      title: "Team of 8 developers",
      desc: "Supplied a Go/React developer team to digitise internal banking processes. Project completed 3 weeks ahead of schedule.",
      metric: "8",
      metricLabel: "developers",
    },
    {
      company: "Logistics",
      title: "DevOps engineer for 6 months",
      desc: "Supplied a senior DevOps engineer to build CI/CD pipelines and migrate to Kubernetes. Time-to-deploy dropped from 2 hours to 7 minutes.",
      metric: "7 min",
      metricLabel: "deploy vs 2 hours",
    },
    {
      company: "EdTech startup",
      title: "Flutter mobile dev team",
      desc: "Augmented a startup's mobile team with 3 Flutter developers. Feature releases sped up by 40%. App launched on App Store in 2 months.",
      metric: "40%",
      metricLabel: "faster feature releases",
    },
  ],
};

/* ─────────────────────────────────────────────
   Translations
───────────────────────────────────────────── */
const T = {
  ru: {
    heroBadge: "IT-аутстафф",
    heroHeading: "Нужны разработчики?\nПодберём за 2 дня.",
    heroSub:
      "Разработчики, дизайнеры, DevOps и QA под ваш стек и бюджет. HR, оформление и замена — на нас.",
    stat1: "150+ специалистов",
    stat2: "5 дней старт",
    stat3: "12+ стеков",
    rolesBadge: "Специалисты",
    rolesHeading: "Кого подберём",
    howBadge: "Как это работает",
    howHeading: "Старт за 5 дней",
    casesBadge: "Кейсы",
    casesHeading: "Успешные кейсы",
    ctaHeading: "Нужны разработчики?",
    ctaSub: "Расскажите о задаче — подберём специалистов за 2 дня",
    ctaBtn: "Обсудить команду →",
    backBtn: "← Все услуги",
  },
  en: {
    heroBadge: "Outstaffing",
    heroHeading: "Ready team\nfor your project",
    heroSub:
      "We supply IT specialists of any level for your stack and budget. Fast start — from 5 days",
    stat1: "150+ specialists",
    stat2: "5 day start",
    stat3: "12+ stacks",
    rolesBadge: "Specialists",
    rolesHeading: "Who we provide",
    howBadge: "How it works",
    howHeading: "Start in 5 days",
    casesBadge: "Cases",
    casesHeading: "Success cases",
    ctaHeading: "Need developers?",
    ctaSub: "Tell us about your need — we'll find specialists within 2 days",
    ctaBtn: "Discuss a team →",
    backBtn: "← All services",
  },
};

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */
export default function OutstaffingPage() {
  return (
    <PageShell activeIndex={2}>
      {(lang) => {
        const t = T[lang];
        const steps = STEPS[lang];
        const cases = CASES[lang];

        return (
          <>
            {/* ── Hero ── */}
            <section className="pt-32 pb-20">
              <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}>
                {/* Dark badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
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

            {/* ── Roles ── */}
            <section>
              <div
                style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}
                className="py-10"
              >
                <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] px-10 py-12">
                  {/* White card badge */}
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#0046FD]/20 bg-[#EFF6FF] px-4 py-1.5 mb-5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0046FD]" />
                    <span className="text-[#0046FD] text-xs font-semibold uppercase tracking-wider">
                      {t.rolesBadge}
                    </span>
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-[#202D57]">
                    {t.rolesHeading}
                  </h2>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                    {ROLES.map((role) => (
                      <div
                        key={role.titleEn}
                        className="rounded-2xl bg-[#F6F6F6] p-6 flex flex-col gap-2"
                      >
                        {/* Icon circle */}
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ background: role.iconBg, color: role.iconColor }}
                        >
                          {role.icon}
                        </div>

                        <p className="font-bold text-[#202D57] mt-1">
                          {lang === "ru" ? role.titleRu : role.titleEn}
                        </p>
                        <p className="text-[#475569] text-sm mt-1">
                          {lang === "ru" ? role.descRu : role.descEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ── How it works ── */}
            <section>
              <div
                style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}
                className="py-10"
              >
                {/* Dark badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">
                    {t.howBadge}
                  </span>
                </div>

                <h2 className="text-4xl font-bold text-white">{t.howHeading}</h2>

                <div className="grid lg:grid-cols-4 gap-5 mt-10">
                  {steps.map((step) => (
                    <div
                      key={step.num}
                      className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6"
                    >
                      <span className="text-[48px] font-black text-[#0046FD]/20 leading-none select-none">
                        {step.num}
                      </span>
                      <h3 className="text-white font-bold mt-2">{step.title}</h3>
                      <p className="text-zinc-400 text-sm mt-2">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── Success cases ── */}
            <section>
              <div
                style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}
                className="py-10"
              >
                <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] px-10 py-12">
                  {/* White card badge */}
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#0046FD]/20 bg-[#EFF6FF] px-4 py-1.5 mb-5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0046FD]" />
                    <span className="text-[#0046FD] text-xs font-semibold uppercase tracking-wider">
                      {t.casesBadge}
                    </span>
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-[#202D57]">
                    {t.casesHeading}
                  </h2>

                  <div className="space-y-6 mt-10">
                    {cases.map((c) => (
                      <div
                        key={c.title}
                        className="rounded-2xl border border-gray-100 p-8 grid lg:grid-cols-3 gap-6 items-center"
                      >
                        {/* Left col */}
                        <div className="lg:col-span-2">
                          <p className="text-[#0046FD] text-xs uppercase font-bold tracking-wider mb-2">
                            {c.company}
                          </p>
                          <h3 className="text-xl font-bold text-[#202D57] mb-3">{c.title}</h3>
                          <p className="text-[#475569] text-sm leading-relaxed">{c.desc}</p>
                        </div>

                        {/* Right col — metric */}
                        <div className="flex flex-col gap-1">
                          <span className="text-4xl font-black text-[#202D57]">{c.metric}</span>
                          <span className="text-[#475569] text-sm">{c.metricLabel}</span>
                        </div>
                      </div>
                    ))}
                  </div>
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

                  <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
                    <a
                      href="/contacts"
                      className="inline-flex items-center gap-2 text-white font-semibold text-base px-10 py-4 rounded-xl hover:opacity-90 transition-opacity"
                      style={{ background: "#0046FD" }}
                    >
                      {t.ctaBtn}
                    </a>
                    <a
                      href="/services"
                      className="inline-flex items-center gap-2 text-[#202D57] font-semibold text-base px-10 py-4 rounded-xl border border-[#202D57]/20 hover:bg-gray-50 transition-colors"
                    >
                      {t.backBtn}
                    </a>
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
