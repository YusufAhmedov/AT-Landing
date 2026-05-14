"use client";

import { useRef } from "react";
import HeroSection from "@/components/ui/glassmorphism-trust-hero";
import { PageShell } from "@/components/ui/page-shell";
import { CinematicFooter } from "@/components/ui/motion-footer";

import { Map, MapMarker, MarkerContent, MarkerPopup, MapControls } from "@/components/ui/map";
import Image from "next/image";
import { SPECIALTY_SERVICES } from "@/lib/services-data";


// ── TRANSLATIONS ─────────────────────────────────────────────────────────────
const T = {
  ru: {
    nav: { home: "Главное", portfolio: "Портфолио", services: "Услуги", about: "О нас", contacts: "Контакты" },
    services: {
      badge: "Услуги", heading: "Полный спектр IT-услуг — под любую задачу и бюджет.", more: "Подробнее",
    },
    products: {
      badge: "Продукты", heading: "Продукты, дающие результат",
      sub: "Запущены, работают, масштабируются. Тысячи пользователей каждый день.", allProjects: "Все проекты",
      items: [
        { name: "Alif Audit",    desc: "Помогает аудиторам хранить отчёты и проводить опросы" },
        { name: "Freelance",     desc: "Облегчает процесс найма фрилансеров и выполнение проектов" },
        { name: "Alif Muhlat",   desc: "Позволяет клиентам продлевать рассрочку, не выходя из дома" },
        { name: "SMS Gate",      desc: "Корпоративный шлюз для массовых и транзакционных SMS-рассылок" },
        { name: "BMS",           desc: "Система управления бизнес-процессами для крупных организаций" },
        { name: "Autocall",      desc: "Автоматизированная система обзвона для маркетинга и уведомлений" },
        { name: "Dogovor",       desc: "Цифровое управление договорами и электронная подпись документов" },
        { name: "Meeting Room",  desc: "Бронирование переговорных комнат и управление встречами" },
        { name: "Job Alif",      desc: "Платформа трудоустройства и найма для рынка Таджикистана" },
      ],
    },
    tech: {
      badge: "Технологии", heading: "Только инновационные решения",
      sub: "Используя передовые технологии, мы создаём продукты, которые работают на вас",
    },
    partners: {
      badge: "Партнёры",
      heading: "С нами работаем лидеры рынка",
      headingAccent: "",
    },
    team: {
      badge: "Команда", heading: "Наша команда",
      sub: "Сплочённость и креативность нашей команды — это уже 50% гарантия исполнения вашей мечты.",
    },
    offices: {
      badge: "Офисы", heading: "Расширяем границы", sub: "Наши офисы в Таджикистане",
    },
    career: {
      badge: "Карьера", heading: "Программисты,\nвам сюда",
      sub: "Реальные продукты, крепкие коллеги, рост без потолка. Присоединяйтесь.",
      cta1: "Посмотреть вакансии", cta2: "Написать HR",
      staff: "250+ специалистов", staffSub: "ждут тебя в команде",
      benefits: ["Гибкий график", "Удалённая работа", "Обучение", "Рост в IT"],
    },
  },
  en: {
    nav: { home: "Home", portfolio: "Portfolio", services: "Services", about: "About", contacts: "Contacts" },
    services: {
      badge: "Services", heading: "A comprehensive approach\nto digitalisation", more: "Learn more",
    },
    products: {
      badge: "Products", heading: "Products that deliver results",
      sub: "Thousands of people use them every day", allProjects: "All projects",
      items: [
        { name: "Alif Audit",    desc: "Helps auditors store reports and conduct surveys" },
        { name: "Freelance",     desc: "Simplifies hiring freelancers and managing projects" },
        { name: "Alif Muhlat",   desc: "Lets customers extend installment plans from home" },
        { name: "SMS Gate",      desc: "Enterprise gateway for bulk and transactional SMS campaigns" },
        { name: "BMS",           desc: "Business management system for large-scale organizations" },
        { name: "Autocall",      desc: "Automated calling system for marketing and notifications" },
        { name: "Dogovor",       desc: "Digital contract management and electronic document signing" },
        { name: "Meeting Room",  desc: "Conference room booking and meeting management" },
        { name: "Job Alif",      desc: "Employment and recruitment platform for the Tajikistan market" },
      ],
    },
    tech: {
      badge: "Technologies", heading: "Innovative solutions only",
      sub: "Using cutting-edge technologies, we build products that work for you",
    },
    partners: {
      badge: "Partners",
      heading: "Trusted by experts.",
      headingAccent: "Used by leaders.",
    },
    team: {
      badge: "Team", heading: "Our team",
      sub: "The cohesion and creativity of our team is already 50% of the guarantee for fulfilling your vision.",
    },
    offices: {
      badge: "Offices", heading: "Expanding boundaries", sub: "Our offices in Tajikistan",
    },
    career: {
      badge: "Career", heading: "Developers,\nthis is your place",
      sub: "Code and caffeine your fuel? Apply now and let's build something great together.",
      cta1: "View openings", cta2: "Email HR",
      staff: "250+ specialists", staffSub: "waiting for you",
      benefits: ["Flexible hours", "Remote work", "Training", "IT growth"],
    },
  },
} as const;

// ── DATA ─────────────────────────────────────────────────────────────────────
const PRODUCT_IMAGES = [
  "https://aliftech.tj/assets/Image1-ce404f1e.webp",
  "https://aliftech.tj/assets/Image2-1588c261.webp",
  "https://aliftech.tj/assets/Image3-b030e7e3.webp",
  "https://aliftech.tj/assets/imgProject4-0d6bd600.webp",
  "https://aliftech.tj/assets/imgProject5-e065f56d.webp",
  "https://aliftech.tj/assets/imgProject6-7ee4d1ff.webp",
  "https://aliftech.tj/assets/imgProject7-36e8cce9.webp",
  "https://aliftech.tj/assets/imgProject8-7d2076af.webp",
  "https://aliftech.tj/assets/imgProject9-ed852b59.webp",
];


const PARTNER_LOGOS = [
  { id: "alif",    src: "https://aliftech.tj/assets/Alif-6769eade.svg",                                    name: "Alif" },
  { id: "gelos",   src: "https://aliftech.tj/assets/gelos-0d62bded.svg",                                   name: "Gelos.tj" },
  { id: "somon",   src: "https://aliftech.tj/assets/Somon.tj-fbf1311e.svg",                                name: "Somon.tj" },
  { id: "magnit",  src: "https://aliftech.tj/assets/Magnit.tj-84a7afb5.svg",                               name: "Magnit.tj" },
  { id: "cmzi",    src: "https://aliftech.tj/assets/cmzi-69d86ba7.svg",                                    name: "CMZI" },
  { id: "ism",     src: "https://aliftech.tj/assets/ism.tj-aaddb79c.svg",                                  name: "ISM.tj" },
  { id: "koleso",  src: "https://aliftech.tj/assets/koleso-9ca89a45.svg",                                  name: "Koleso" },
  { id: "tamosho", src: "https://aliftech.tj/assets/tamosho-ad54361c.svg",                                 name: "Tamosho" },
  { id: "akika",   src: "https://aliftech.tj/assets/akika-5a51259c.svg",                                   name: "Akika" },
  { id: "flo",     src: "https://aliftech.tj/assets/FLO-7eb93605.svg",                                     name: "FLO" },
  { id: "paykar",  src: "https://aliftech.tj/assets/%D0%9F%D0%B0%D0%B9%D0%BA%D0%B0%D1%80-a96a0165.svg",  name: "Paykar" },
  { id: "volna",   src: "https://aliftech.tj/assets/Volna-98b83b38.svg",                                   name: "Volna" },
  { id: "arzanda", src: "https://aliftech.tj/assets/arzanda-e7bde2ac.svg",                                 name: "Arzanda" },
  { id: "evar",    src: "https://aliftech.tj/assets/evar-64d94dc2.svg",                                    name: "Evar" },
  { id: "qolin",   src: "https://aliftech.tj/assets/qolin-b926b4c1.svg",                                   name: "Qolin Service" },
];

const TECH_ITEMS = [
  { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "Golang",     src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg" },
  { name: "Python",     src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "React JS",   src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Vue.js",     src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg" },
  { name: "Swift",      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swift/swift-original.svg" },
  { name: "Kotlin",     src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg" },
  { name: "Laravel",    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" },
  { name: "Docker",     src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { name: "HTML",       src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
  { name: "CSS",        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
  { name: "Redux",      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg" },
  { name: "Github",     src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
  { name: "Figma",      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
  { name: "Sass",       src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sass/sass-original.svg" },
  { name: "Android",    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg" },
  { name: "PHP",        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
  { name: "Notion",     src: null, icon: "N",  bg: "#191919", color: "#fff" },
  { name: ".NET",       src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg" },
  { name: "After Effects", src: null, icon: "Ae", bg: "#1e0640", color: "#9999FF" },
  { name: "Adobe XD",  src: null, icon: "Xd", bg: "#FF2BC2", color: "#fff" },
];


// ── MAIN PAGE ─────────────────────────────────────────────────────────────────
export default function Home() {
  const productsRef = useRef<HTMLDivElement>(null);
  const scrollProducts = (dir: "left" | "right") => {
    if (!productsRef.current) return;
    productsRef.current.scrollBy({ left: dir === "right" ? 420 : -420, behavior: "smooth" });
  };

  return (
    <PageShell activeIndex={0}>
    {(lang) => {
    const t = T[lang];
    return (
    <>
      {/* ── HERO ── */}
      <HeroSection lang={lang} />

      {/* ── SERVICES ── */}
      <section className="dark-section relative z-10 pb-10" style={{ marginTop: "-60px" }}>
        <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}>
          <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] px-8 pt-10 pb-10 lg:px-10">
            <div className="flex items-end justify-between mb-10">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#0046FD]/20 bg-[#EFF6FF] px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0046FD]" />
                  <span className="text-[#0046FD] text-xs font-semibold uppercase tracking-wider">{t.services.badge}</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-[#202D57] leading-tight whitespace-pre-line">{t.services.heading}</h2>
              </div>
              <a href="/services" className="text-[#202D57] text-base hidden lg:flex items-center gap-1 hover:text-[#0046FD] transition-colors shrink-0 mb-2">
                {t.services.more}
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="m12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
              </a>
            </div>
            <div className="grid lg:grid-cols-3 gap-5">
              {SPECIALTY_SERVICES[lang].map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] p-7 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  style={{ background: "#F8FAFF" }}
                >
                  <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-[60px] opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none" style={{ background: s.accent }} />
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider" style={{ borderColor: `${s.accent}30`, color: s.accent, background: `${s.accent}10` }}>
                      {s.badge}
                    </span>
                    <svg className="w-4 h-4 text-[#CBD5E1] group-hover:text-[#0046FD] group-hover:translate-x-0.5 transition-all duration-300" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#202D57] mb-2 group-hover:text-[#0046FD] transition-colors duration-300">{s.title}</h3>
                    <p className="text-[#475569] text-sm leading-relaxed">{s.desc}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {s.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-semibold uppercase tracking-wide text-[#64748B] border border-[#E2E8F0] px-2.5 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section className="dark-section">
        <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}>
          <div className="pb-10 pt-10">
            <div className="relative">
              <header>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">{t.products.badge}</span>
                </div>
                <h2 className="text-4xl lg:text-6xl font-bold text-white">{t.products.heading}</h2>
                <p className="text-lg text-zinc-400 font-normal leading-relaxed mt-3">{t.products.sub}</p>
              </header>

              <div className="hidden xl:flex items-center gap-8 absolute right-0 top-[52px]">
                <a href="/portfolio" className="text-zinc-400 text-base hover:text-white transition-colors">{t.products.allProjects}</a>
                <div className="flex gap-3">
                  <button onClick={() => scrollProducts("left")} className="p-2.5 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/10 text-zinc-400 hover:text-white transition-all duration-300">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
                  </button>
                  <button onClick={() => scrollProducts("right")} className="p-2.5 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/10 text-zinc-400 hover:text-white transition-all duration-300">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
                  </button>
                </div>
              </div>

              <div className="relative">
                <div className="absolute right-0 top-12 bottom-6 w-20 pointer-events-none z-10"
                  style={{ background: "linear-gradient(to right, transparent, #06080F)" }} />
              <div
                ref={productsRef}
                className="pt-12 flex gap-5 overflow-x-auto pb-6 scroll-smooth no-scrollbar pr-8"
              >
                {t.products.items.map((p, i) => (
                  <div
                    key={p.name}
                    className="group relative overflow-hidden rounded-2xl border border-white/[0.07] hover:border-[#0046FD]/35 flex-shrink-0 flex flex-col transition-all duration-500 cursor-pointer"
                    style={{ background: "rgba(255,255,255,0.03)", width: 360 }}
                  >
                    {/* screenshot */}
                    <div className="relative overflow-hidden h-52 bg-zinc-900">
                      <Image
                        src={PRODUCT_IMAGES[i]}
                        alt={p.name}
                        width={360}
                        height={208}
                        className="w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    </div>
                    {/* content */}
                    <div className="p-6 flex flex-col gap-2">
                      <h3 className="text-white text-xl font-semibold group-hover:text-[#80AAFF] transition-colors duration-300">{p.name}</h3>
                      <p className="text-zinc-500 text-sm leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGIES + PARTNERS ── */}
      <section className="dark-section">
        <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }} className="py-10">
          <div className="grid lg:grid-cols-2 gap-6 items-stretch">

            {/* Tech card */}
            <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] overflow-hidden flex flex-col">
              <div className="px-10 pt-10 pb-6 text-[#202D57]">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#0046FD]/20 bg-[#EFF6FF] px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0046FD]" />
                  <span className="text-[#0046FD] text-xs font-semibold uppercase tracking-wider">{t.tech.badge}</span>
                </div>
                <h2 className="leading-tight text-3xl lg:text-4xl font-bold">{t.tech.heading}</h2>
                <p className="text-base text-[#475569] font-normal leading-relaxed mt-3">{t.tech.sub}</p>
              </div>
              <div>
                {([
                  { items: TECH_ITEMS.slice(0, 8),   cls: "animate-marquee",         dur: "32s" },
                  { items: TECH_ITEMS.slice(7, 15),  cls: "animate-marquee-reverse", dur: "28s" },
                  { items: TECH_ITEMS.slice(14),     cls: "animate-marquee",         dur: "35s" },
                ] as const).map((row, ri) => (
                  <div key={ri} className={`border-t ${ri === 2 ? "border-b" : ""} border-gray-100 py-3.5`}>
                    <div
                      className="overflow-hidden"
                      style={{
                        maskImage: "linear-gradient(to right,transparent,black 5%,black 95%,transparent)",
                        WebkitMaskImage: "linear-gradient(to right,transparent,black 5%,black 95%,transparent)",
                      }}
                    >
                      <div className={`flex w-max ${row.cls} gap-8 px-4`} style={{ animationDuration: row.dur }}>
                        {[...row.items, ...row.items, ...row.items].map((tech, i) => (
                          <div key={i} className="flex items-center gap-2 flex-shrink-0">
                            {tech.src ? (
                              <Image src={tech.src} alt={tech.name} width={24} height={24} className="w-6 h-6" loading="lazy" />
                            ) : (
                              <div className="w-6 h-6 rounded-md flex items-center justify-center font-bold text-[8px] flex-shrink-0" style={{ background: tech.bg, color: tech.color }}>
                                {tech.icon}
                              </div>
                            )}
                            <span className="text-xs font-semibold text-[#202D57] whitespace-nowrap">{tech.name}</span>
                            <span className="text-[#0046FD] ml-4 text-[10px]">✦</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Partners card */}
            <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] overflow-hidden flex flex-col">
              <div className="px-10 pt-10 pb-6 text-[#202D57]">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#0046FD]/20 bg-[#EFF6FF] px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0046FD]" />
                  <span className="text-[#0046FD] text-xs font-semibold uppercase tracking-wider">{t.partners.badge}</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold leading-tight">
                  {t.partners.heading}<br />
                  <span className="text-[#0046FD]">{t.partners.headingAccent}</span>
                </h2>
                <p className="text-[#475569] text-sm leading-relaxed mt-3">
                  {lang === "ru"
                    ? `От стартапов до корпораций — работаем с компаниями любого масштаба.`
                    : `${PARTNER_LOGOS.length}+ companies across Tajikistan and Uzbekistan work with us`}
                </p>
              </div>
              <div>
                {([
                  { logos: PARTNER_LOGOS.slice(0, 8),  cls: "animate-marquee",         dur: "30s" },
                  { logos: PARTNER_LOGOS.slice(7),     cls: "animate-marquee-reverse", dur: "26s" },
                ] as const).map((row, ri) => (
                  <div key={ri} className={`border-t ${ri === 1 ? "border-b" : ""} border-gray-100 py-5`}>
                    <div
                      className="overflow-hidden"
                      style={{
                        maskImage: "linear-gradient(to right,transparent,black 6%,black 94%,transparent)",
                        WebkitMaskImage: "linear-gradient(to right,transparent,black 6%,black 94%,transparent)",
                      }}
                    >
                      <div className={`flex w-max ${row.cls} items-center gap-10 px-4`} style={{ animationDuration: row.dur }}>
                        {[...row.logos, ...row.logos, ...row.logos].map(({ id, src, name }, i) => (
                          <div key={`${id}-${i}`} className="flex items-center gap-10 flex-shrink-0">
                            <Image src={src} alt={name} width={120} height={32} className="h-8 max-w-[120px] object-contain opacity-70 hover:opacity-100 transition-opacity" loading="lazy" />
                            <span className="text-[#0046FD]/25 text-[10px]">✦</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── MAP ── */}
      <section className="dark-section">
        <style>{`
          @keyframes sonar-expand {
            0%   { transform: scale(0.8); opacity: 0.9; }
            100% { transform: scale(5);   opacity: 0;   }
          }
          .sonar-a { animation: sonar-expand 2.8s ease-out infinite; }
          .sonar-b { animation: sonar-expand 2.8s ease-out infinite 0.93s; }
          .sonar-c { animation: sonar-expand 2.8s ease-out infinite 1.86s; }
        `}</style>

        <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }} className="py-10">

            {/* Section header */}
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0046FD] animate-pulse" />
                  <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">{t.offices.badge}</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">{t.offices.heading}</h2>
                <p className="text-zinc-400 text-base mt-3">{t.offices.sub}</p>
              </div>

              {/* Location pills */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                {[
                  { city: "Dushanbe", addr: "ул. Багаутдинова, 9 · 734019" },
                  { city: "Khujand",  addr: "ул. Исмоили Сомони, 18" },
                ].map(({ city, addr }) => (
                  <div key={city} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.05] border border-white/[0.08]">
                    <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ background: "#0046FD" }}>
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-white text-sm">{city}</p>
                      <p className="text-white/40 text-xs">{addr}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-white/[0.08]" style={{ height: 420, boxShadow: "0 0 60px rgba(0,70,253,0.10)" }}>
              <Map
                center={[69.2, 39.55]}
                zoom={6.2}
                styles={{
                  dark: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
                  light: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
                }}
                minZoom={4}
                maxZoom={14}
                scrollZoom={false}
                doubleClickZoom={false}
                dragRotate={false}
              >
                <MapMarker longitude={68.7808} latitude={38.5598}>
                  <MarkerContent>
                    <div className="relative flex items-center justify-center w-5 h-5">
                      <div className="sonar-a absolute w-5 h-5 rounded-full border border-[#0046FD]/80" />
                      <div className="sonar-b absolute w-5 h-5 rounded-full border border-[#0046FD]/60" />
                      <div className="sonar-c absolute w-5 h-5 rounded-full border border-[#0046FD]/40" />
                      <div className="relative z-10 w-3.5 h-3.5 rounded-full border-2 border-white shadow-lg" style={{ background: "#0046FD" }} />
                      <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-green-400 border border-white z-20" />
                    </div>
                  </MarkerContent>
                  <MarkerPopup closeButton>
                    <div className="flex items-center gap-3 min-w-[180px]">
                      <div className="w-9 h-9 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ background: "#0046FD" }}>
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </div>
                      <div>
                        <p className="font-bold text-sm text-gray-900">Alif Tech — Dushanbe</p>
                        <p className="text-xs text-gray-500 leading-tight">ул. Багаутдинова, 9</p>
                        <p className="text-xs text-gray-400">Index: 734019</p>
                      </div>
                    </div>
                  </MarkerPopup>
                </MapMarker>

                <MapMarker longitude={69.6224} latitude={40.2808}>
                  <MarkerContent>
                    <div className="relative flex items-center justify-center w-5 h-5">
                      <div className="sonar-a absolute w-5 h-5 rounded-full border border-[#0046FD]/80" />
                      <div className="sonar-b absolute w-5 h-5 rounded-full border border-[#0046FD]/60" />
                      <div className="sonar-c absolute w-5 h-5 rounded-full border border-[#0046FD]/40" />
                      <div className="relative z-10 w-3.5 h-3.5 rounded-full border-2 border-white shadow-lg" style={{ background: "#0046FD" }} />
                      <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-green-400 border border-white z-20" />
                    </div>
                  </MarkerContent>
                  <MarkerPopup closeButton>
                    <div className="flex items-center gap-3 min-w-[180px]">
                      <div className="w-9 h-9 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ background: "#0046FD" }}>
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </div>
                      <div>
                        <p className="font-bold text-sm text-gray-900">Alif Tech — Khujand</p>
                        <p className="text-xs text-gray-500 leading-tight">ул. Исмоили Сомони, 18</p>
                      </div>
                    </div>
                  </MarkerPopup>
                </MapMarker>

                <MapControls position="bottom-right" showZoom showFullscreen />
              </Map>
            </div>

        </div>
      </section>

      {/* ── CAREER ── */}
      <section className="dark-section">
        <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }} className="py-10">
          <div
            className="rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] px-10 pt-10 pb-16 relative"
            style={{ background: "radial-gradient(ellipse at top right, #DBEAFE 0%, transparent 65%), white" }}
          >
            <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#0046FD]/20 bg-[#EFF6FF] px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0046FD]" />
                  <span className="text-[#0046FD] text-xs font-semibold uppercase tracking-wider">{t.career.badge}</span>
                </div>
                <h2 className="text-5xl lg:text-6xl font-bold text-[#202D57] leading-tight mb-6 whitespace-pre-line">
                  {t.career.heading}
                </h2>
                <p className="text-[#475569] text-base leading-relaxed mb-10 max-w-sm">{t.career.sub}</p>
                <div className="flex flex-wrap gap-4">
                  <a href="/contacts"
                    className="inline-flex items-center gap-2 text-white font-semibold text-base px-8 py-3.5 rounded-xl hover:opacity-90 transition-opacity"
                    style={{ background: "#0046FD" }}>
                    {t.career.cta1}
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="m12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
                  </a>
                  <a href="mailto:hr@aliftech.net"
                    className="inline-flex items-center gap-2 text-[#0046FD] font-semibold text-base px-8 py-3.5 rounded-xl border border-[#0046FD]/30 hover:bg-[#EFF6FF] transition-colors">
                    {t.career.cta2}
                  </a>
                </div>
                <div className="mt-10 grid grid-cols-2 gap-3">
                  {t.career.benefits.map((b) => (
                    <div key={b} className="flex items-center gap-2 text-sm text-[#475569]">
                      <svg className="w-4 h-4 text-[#0046FD] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
                      {b}
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <Image
                  src="https://aliftech.tj/assets/image_1-4b63b2c2.webp"
                  alt="Alif Tech team"
                  width={640}
                  height={420}
                  className="w-full h-[420px] object-cover rounded-3xl shadow-xl"
                  loading="lazy"
                />
                <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-2xl px-5 py-4 flex items-center gap-3 border border-[#0046FD]/15 ring-1 ring-[#0046FD]/10">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#0046FD" }}>
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
                  </div>
                  <div>
                    <div className="font-bold text-[#202D57] text-sm">{t.career.staff}</div>
                    <div className="text-[#475569] text-xs">{t.career.staffSub}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CINEMATIC FOOTER ── */}
      <CinematicFooter lang={lang} />
    </>
    );
    }}
    </PageShell>
  );
}
