"use client";

import { PageShell } from "@/components/ui/page-shell";
import { CinematicFooter } from "@/components/ui/motion-footer";
import Image from "next/image";

// ── DATA ─────────────────────────────────────────────────────────────────────

const TEAM = [
  { photo: "https://aliftech.tj/assets/image_1-4b63b2c2.webp", nameRu: "Алишер Каримов",  nameEn: "Alisher Karimov",  roleRu: "CEO & Co-founder",     roleEn: "CEO & Co-founder" },
  { photo: "https://aliftech.tj/assets/image_2-034a6955.webp", nameRu: "Зарина Рашидова", nameEn: "Zarina Rashidova", roleRu: "Head of Design",        roleEn: "Head of Design" },
  { photo: "https://aliftech.tj/assets/image_3-cfbfba8f.webp", nameRu: "Фирдавс Назаров", nameEn: "Firdavs Nazarov",  roleRu: "Lead Backend Engineer", roleEn: "Lead Backend Engineer" },
  { photo: "https://aliftech.tj/assets/image_4-8937cdba.webp", nameRu: "Камола Усманова", nameEn: "Kamola Usmanova",  roleRu: "Product Manager",       roleEn: "Product Manager" },
  { photo: "https://aliftech.tj/assets/image_5-094d68e7.webp", nameRu: "Бахром Турсунов", nameEn: "Bakhrom Tursunov", roleRu: "Mobile Developer",      roleEn: "Mobile Developer" },
];

const VALUES = [
  { img: "https://aliftech.tj/assets/alif-7dbbf538.png",    titleRu: "Мы как Алиф",                     titleEn: "We are like Alif",                  descRu: "Мы прямые, честные и искренние, как буква «Алиф»",                                                     descEn: "We are straightforward, honest and sincere, like the letter Alif" },
  { img: "https://aliftech.tj/assets/exclude-6a9fce83.png", titleRu: "Алиф — наш",                      titleEn: "Alif is ours",                       descRu: "Выполняем работу от чистого сердца",                                                                   descEn: "We do our work from the heart" },
  { img: "https://aliftech.tj/assets/man-4028f086.png",     titleRu: "Мы необычные",                    titleEn: "We are extraordinary",               descRu: "Ломаем стереотипы и превосходим ожидания",                                                            descEn: "We break stereotypes and exceed expectations" },
  { img: "https://aliftech.tj/assets/peoples-399022dd.png", titleRu: "Мы не безразличны",               titleEn: "We care",                            descRu: "Не говорим: «Это не моя проблема». Всегда протягиваем руку помощи",                                   descEn: "We don't say \"That's not my problem.\" We always lend a helping hand" },
  { img: "https://aliftech.tj/assets/arrow-de10a5f9.png",   titleRu: "Мы владеем над своими желаниями", titleEn: "We master our desires",              descRu: "Дисциплина превыше всего",                                                                            descEn: "Discipline above all" },
  { img: "https://aliftech.tj/assets/hands-a3d04fbb.png",   titleRu: "Сегодня мы лучше, чем вчера",    titleEn: "Today we are better than yesterday", descRu: "Делимся и получаем фидбэки, становясь лучше",                                                         descEn: "We share and receive feedback, becoming better" },
  { img: "https://aliftech.tj/assets/up-4cad9cbc.png",      titleRu: "Прогресс не бывает без ошибок",  titleEn: "Progress doesn't happen without mistakes", descRu: "Принимаем свои ошибки и стараемся их больше не повторять",                                    descEn: "We accept our mistakes and try not to repeat them" },
];

// ── TRANSLATIONS ─────────────────────────────────────────────────────────────

const T = {
  ru: {
    badge: "О компании",
    heading: "Alif Tech",
    sub: "Инновационная IT-компания из Таджикистана, создающая продукты мирового уровня",
    stats: [
      { val: "5",    sub: "лет на рынке" },
      { val: "250+", sub: "специалистов" },
      { val: "150+", sub: "разработчиков" },
      { val: "25+",  sub: "продуктов" },
    ],
    storyBadge: "История",
    storyHeading: "Как мы начинали",
    story: "Alif Tech была основана в 2021 году как технологическое подразделение группы компаний Alif. Мы начинали как небольшая команда разработчиков, работавших над внутренними инструментами для финтех-бизнеса.\n\nСегодня мы — независимая IT-компания с командой из 250+ специалистов, 25+ собственными продуктами и десятками довольных клиентов по всей Центральной Азии.\n\nМы базируемся в Душанбе и Худжанде (Таджикистан), работаем с клиентами из Таджикистана, Узбекистана и стран СНГ.",
    valuesBadge: "Ценности",
    valuesHeading: "Ценности, которые объединяют нас",
    teamBadge: "Команда",
    teamHeading: "Люди, которые делают это возможным",
    cta: "Работать с нами →",
  },
  en: {
    badge: "About us",
    heading: "Alif Tech",
    sub: "An innovative IT company from Tajikistan building world-class products",
    stats: [
      { val: "5",    sub: "years on market" },
      { val: "250+", sub: "specialists" },
      { val: "150+", sub: "developers" },
      { val: "25+",  sub: "products" },
    ],
    storyBadge: "Story",
    storyHeading: "How we started",
    story: "Alif Tech was founded in 2021 as the technology division of the Alif Group of companies. We started as a small team of developers working on internal tools for the fintech business.\n\nToday we are an independent IT company with a team of 250+ specialists, 25+ proprietary products, and dozens of satisfied clients across Central Asia.\n\nWe are based in Dushanbe and Khujand (Tajikistan), working with clients from Tajikistan, Uzbekistan, and the CIS countries.",
    valuesBadge: "Values",
    valuesHeading: "Values that unite us",
    teamBadge: "Team",
    teamHeading: "The people who make it possible",
    cta: "Work with us →",
  },
};

// ── PAGE ──────────────────────────────────────────────────────────────────────

export default function About() {
  return (
    <PageShell activeIndex={3}>
      {(lang) => {
        const t = T[lang];
        return (
          <>
            {/* ── HERO ── */}
            <section className="dark-section pt-32 pb-20">
              <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">{t.badge}</span>
                </div>
                <h1 className="text-6xl lg:text-8xl font-bold tracking-tighter text-white leading-none mb-4">
                  {t.heading}
                </h1>
                <p className="text-zinc-400 text-xl max-w-xl mt-4">{t.sub}</p>
                <div className="flex gap-12 mt-10">
                  {t.stats.map((s) => (
                    <div key={s.sub}>
                      <div className="text-3xl font-black text-white">{s.val}</div>
                      <div className="text-white/40 text-sm mt-1">{s.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── ИСТОРИЯ ── */}
            <section className="dark-section">
              <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }} className="py-10">
                <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] px-10 pt-10 pb-10">
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#0046FD]/20 bg-[#EFF6FF] px-4 py-1.5 mb-5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0046FD]" />
                        <span className="text-[#0046FD] text-xs font-semibold uppercase tracking-wider">{t.storyBadge}</span>
                      </div>
                      <h2 className="text-4xl lg:text-5xl font-bold text-[#202D57] leading-tight mb-8">
                        {t.storyHeading}
                      </h2>
                      {t.story.split("\n\n").map((para, i) => (
                        <p key={i} className="text-[#475569] text-base mt-3 leading-relaxed">{para}</p>
                      ))}
                    </div>
                    <div className="rounded-3xl overflow-hidden">
                      <Image
                        src="https://aliftech.tj/assets/image_3-cfbfba8f.webp"
                        alt="Alif Tech office"
                        width={600}
                        height={384}
                        className="w-full h-96 object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ── ЦЕННОСТИ ── */}
            <section className="dark-section">
              <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }} className="py-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">{t.valuesBadge}</span>
                </div>
                <h2 className="text-4xl font-bold text-white mb-10">{t.valuesHeading}</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {VALUES.map((v) => (
                    <div key={v.titleEn} className="bg-white rounded-2xl p-8 shadow-sm">
                      <Image
                        src={v.img}
                        alt={lang === "ru" ? v.titleRu : v.titleEn}
                        width={48}
                        height={48}
                        className="w-12 h-12 object-contain mb-4"
                        loading="lazy"
                      />
                      <h3 className="text-[#202D57] font-bold mb-2">{lang === "ru" ? v.titleRu : v.titleEn}</h3>
                      <p className="text-[#475569] text-sm leading-relaxed">{lang === "ru" ? v.descRu : v.descEn}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── КОМАНДА + CTA ── */}
            <section className="dark-section">
              <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }} className="py-10">
                <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] px-10 pt-10 pb-10">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#0046FD]/20 bg-[#EFF6FF] px-4 py-1.5 mb-5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0046FD]" />
                    <span className="text-[#0046FD] text-xs font-semibold uppercase tracking-wider">{t.teamBadge}</span>
                  </div>
                  <h2 className="text-4xl lg:text-5xl font-bold text-[#202D57] leading-tight mb-10">
                    {t.teamHeading}
                  </h2>
                  <div className="grid lg:grid-cols-5 sm:grid-cols-2 gap-6">
                    {TEAM.map((m) => (
                      <div key={m.nameEn}>
                        <Image
                          src={m.photo}
                          alt={lang === "ru" ? m.nameRu : m.nameEn}
                          width={300}
                          height={208}
                          className="w-full h-52 object-cover rounded-2xl mb-3"
                          loading="lazy"
                        />
                        <p className="font-bold text-[#202D57] text-sm">{lang === "ru" ? m.nameRu : m.nameEn}</p>
                        <p className="text-[#0046FD] text-xs mt-0.5 font-medium">{lang === "ru" ? m.roleRu : m.roleEn}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-center mt-14 mb-4">
                  <a
                    href="/contacts"
                    className="inline-flex items-center gap-2 text-white font-semibold text-base px-10 py-4 rounded-xl hover:opacity-90 transition-opacity"
                    style={{ background: "#0046FD" }}
                  >
                    {t.cta}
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
