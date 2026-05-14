"use client";

import { PageShell } from "@/components/ui/page-shell";
import { CinematicFooter } from "@/components/ui/motion-footer";
import { SPECIALTY_SERVICES } from "@/lib/services-data";

const T = {
  ru: { badge: "Услуги", heading: "Что мы делаем", sub: "SaaS, заказная разработка или аутстафф — выберите формат под задачу.", specialtyBadge: "Направления", specialtyHeading: "Специализированные услуги", specialtySub: "Три ключевых направления с отдельной экспертизой и портфолио", ctaBadge: "Начнём?", ctaHeading: "Готовы обсудить ваш проект?", ctaSub: "Бесплатная консультация — расскажите о проблеме, остальное за нас.", ctaPrimary: "Оставить заявку →", ctaSecondary: "Посмотреть продукты →" },
  en: { badge: "Services", heading: "What we do", sub: "From consulting to development — a comprehensive approach to your IT challenges", specialtyBadge: "Directions", specialtyHeading: "Specialised services", specialtySub: "Three key directions with dedicated expertise and portfolio", ctaBadge: "Start?", ctaHeading: "Ready to discuss your project?", ctaSub: "Tell us about your challenge — we'll find the best solution.", ctaPrimary: "Get in touch →", ctaSecondary: "View portfolio →" },
};

export default function Services() {
  return (
    <PageShell activeIndex={2}>
      {(lang) => {
        const t = T[lang];
        return (
          <>
            {/* Hero + services */}
            <section className="pt-32 pb-10">
              <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
                  <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">{t.badge}</span>
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter text-white leading-[0.92] mb-3">
                  {t.heading}
                </h1>
                <p className="text-zinc-400 text-xl max-w-xl mb-12">{t.sub}</p>
                <div className="grid lg:grid-cols-3 gap-6">
                  {SPECIALTY_SERVICES[lang].map((s) => (
                    <a
                      key={s.href}
                      href={s.href}
                      className="group relative overflow-hidden rounded-[2rem] border border-white/[0.08] p-8 flex flex-col gap-6 transition-all duration-500 hover:border-white/20 hover:-translate-y-1"
                      style={{ background: "rgba(255,255,255,0.03)" }}
                    >
                      {/* Accent glow */}
                      <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none" style={{ background: s.accent }} />

                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider" style={{ borderColor: `${s.accent}40`, color: s.accent, background: `${s.accent}12` }}>
                          {s.badge}
                        </span>
                        <svg className="w-5 h-5 text-white/30 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                        </svg>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-white/90">{s.title}</h3>
                        <p className="text-zinc-400 text-sm leading-relaxed">{s.desc}</p>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-auto">
                        {s.tags.map((tag) => (
                          <span key={tag} className="text-[10px] font-semibold uppercase tracking-wide text-zinc-500 border border-white/[0.07] px-2.5 py-1 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </section>

            {/* CTA */}

            <section>
              <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }} className="py-10">
                <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] px-10 py-12">
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#0046FD]/20 bg-[#EFF6FF] px-4 py-1.5 mb-5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0046FD]" />
                        <span className="text-[#0046FD] text-xs font-semibold uppercase tracking-wider">{t.ctaBadge}</span>
                      </div>
                      <h3 className="text-3xl lg:text-4xl font-bold text-[#202D57]">{t.ctaHeading}</h3>
                      <p className="text-[#475569] mt-4 text-base leading-relaxed">{t.ctaSub}</p>
                    </div>
                    <div className="flex flex-col gap-4">
                      <a href="/contacts" className="inline-flex items-center justify-center gap-2 bg-[#0046FD] text-white font-bold text-base px-8 py-4 rounded-xl hover:bg-[#0035C0] transition-colors">
                        {t.ctaPrimary}
                      </a>
                      <a href="/portfolio" className="inline-flex items-center justify-center gap-2 border border-[#0046FD] text-[#0046FD] font-bold text-base px-8 py-4 rounded-xl hover:bg-[#EFF6FF] transition-colors">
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
