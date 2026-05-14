"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Typography } from "alif-ui";
import NeuralBackground from "@/components/ui/flow-field-background";
import { PARTNER_LOGOS } from "@/lib/partners-data";

const STATS = {
  ru: [
    { value: "25+",  label: "запущенных продуктов" },
    { value: "5+",   label: "лет на рынке" },
    { value: "250+", label: "специалистов в команде" },
    { value: "150+", label: "компаний-партнёров" },
  ],
  en: [
    { value: "25+",  label: "products launched" },
    { value: "5+",   label: "years on the market" },
    { value: "250+", label: "team specialists" },
    { value: "150+", label: "partner companies" },
  ],
};

export default function HeroSection({ lang = "ru" }: { lang?: "ru" | "en" }) {
  const stats = STATS[lang];

  return (
    <section
      className="relative w-full overflow-hidden font-sans dark-section"
      style={{ backgroundColor: "#06080F" }}
    >
      <style>{`
        @keyframes hero-rise {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes hero-marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .hero-rise { animation: hero-rise 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        .hero-d1 { animation-delay: 0.05s; }
        .hero-d2 { animation-delay: 0.15s; }
        .hero-d3 { animation-delay: 0.30s; }
        .hero-d4 { animation-delay: 0.45s; }
        .hero-d5 { animation-delay: 0.60s; }
        .hero-d6 { animation-delay: 0.80s; }
        .hero-marquee { animation: hero-marquee 50s linear infinite; }
      `}</style>

      {/* Neural background */}
      <div
        className="absolute inset-0 z-0 opacity-50"
        style={{
          maskImage: "linear-gradient(180deg, transparent, black 12%, black 78%, transparent)",
          WebkitMaskImage: "linear-gradient(180deg, transparent, black 12%, black 78%, transparent)",
        }}
      >
        <NeuralBackground color="#0046FD" trailOpacity={0.06} particleCount={180} speed={0.6} />
      </div>

      {/* Subtle radial highlight */}
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[700px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center top, rgba(0,70,253,0.18), transparent 60%)",
        }}
      />

      <div
        className="relative z-10 pt-24 pb-8 md:pt-28 md:pb-10"
        style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}
      >
        {/* Badge */}
        <div className="hero-rise hero-d1">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#0046FD] opacity-60 animate-ping" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#0046FD]" />
            </span>
            <span className="text-[11px] font-medium tracking-wide text-zinc-300">
              {lang === "ru" ? "IT-компания полного цикла" : "Full-cycle IT company"}
            </span>
          </div>
        </div>

        {/* H1 */}
        <h1
          className="hero-rise hero-d2 mt-6 text-white font-medium tracking-tighter leading-[0.95] text-4xl sm:text-5xl md:text-6xl lg:text-7xl max-w-[18ch]"
          style={{
            maskImage: "linear-gradient(180deg, black 0%, black 92%, rgba(0,0,0,0.7) 100%)",
            WebkitMaskImage: "linear-gradient(180deg, black 0%, black 92%, rgba(0,0,0,0.7) 100%)",
          }}
        >
          {lang === "ru" ? (
            <>
              Делаем цифровые{" "}
              <span className="bg-gradient-to-br from-white via-[#c8daff] to-[#80AAFF] bg-clip-text text-transparent">
                продукты,
              </span>
              <br />
              которыми пользуются{" "}
              <span className="bg-gradient-to-br from-white via-[#c8daff] to-[#80AAFF] bg-clip-text text-transparent">
                миллионы
              </span>
            </>
          ) : (
            <>
              We build digital{" "}
              <span className="bg-gradient-to-br from-white via-[#c8daff] to-[#80AAFF] bg-clip-text text-transparent">
                products
              </span>
              <br />
              used by{" "}
              <span className="bg-gradient-to-br from-white via-[#c8daff] to-[#80AAFF] bg-clip-text text-transparent">
                millions
              </span>
            </>
          )}
        </h1>

        {/* Subtitle */}
        <Typography
          variant="body"
          size="l"
          weight="regular"
          element="p"
          className="hero-rise hero-d3 mt-5 max-w-xl text-zinc-400"
        >
          {lang === "ru"
            ? "Разрабатываем SaaS, заказное ПО и увеличиваем команду."
            : "We build SaaS, custom software and scale your team."}
        </Typography>

        {/* CTAs */}
        <div className="hero-rise hero-d4 mt-8 flex flex-wrap gap-3">
          <a
            href="/contacts"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-zinc-100"
          >
            {lang === "ru" ? "Связаться с нами" : "Contact us"}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/[0.07] hover:border-white/[0.2]"
          >
            {lang === "ru" ? "Наши продукты" : "Our products"}
          </a>
        </div>

        {/* Stats row */}
        <div className="hero-rise hero-d5 mt-10 md:mt-12 grid grid-cols-2 md:grid-cols-4 gap-y-6 border-t border-white/[0.06] pt-6">
          {stats.map((s, i) => (
            <div
              key={s.value}
              className={`flex flex-col gap-1.5 ${
                i < 3 ? "md:border-r md:border-white/[0.06]" : ""
              } md:pr-6`}
            >
              <Typography
                variant="display"
                size="s"
                weight="medium"
                element="span"
                className="text-white"
              >
                {s.value}
              </Typography>
              <Typography
                variant="description"
                size="s"
                weight="regular"
                element="span"
                className="text-zinc-500"
              >
                {s.label}
              </Typography>
            </div>
          ))}
        </div>
      </div>

      {/* Partner logos strip */}
      <div className="hero-rise hero-d6 relative z-10 border-t border-white/[0.05] pb-8 pt-6">
        <Typography
          variant="description"
          size="s"
          weight="medium"
          element="p"
          className="text-center uppercase tracking-[0.2em] text-zinc-600 mb-4"
        >
          {lang === "ru" ? "Нам доверяют" : "Trusted by"}
        </Typography>
        <div
          className="relative overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div className="hero-marquee flex w-max items-center gap-14 px-4">
            {[...PARTNER_LOGOS, ...PARTNER_LOGOS, ...PARTNER_LOGOS].map(
              ({ id, src, name }, i) => (
                <div
                  key={`${id}-${i}`}
                  className="flex-shrink-0 grayscale opacity-40 hover:opacity-90 hover:grayscale-0 transition-all duration-300"
                >
                  <Image
                    src={src}
                    alt={name}
                    width={110}
                    height={32}
                    className="h-7 max-w-[110px] object-contain"
                    loading="lazy"
                  />
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
