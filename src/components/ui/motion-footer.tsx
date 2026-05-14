"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ── STYLES ──────────────────────────────────────────────────────────────────
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap');

.alif-footer-wrapper {
  font-family: 'Plus Jakarta Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  --pill-bg-1: rgba(255,255,255,0.05);
  --pill-bg-2: rgba(255,255,255,0.02);
  --pill-shadow: rgba(0,0,0,0.3);
  --pill-highlight: rgba(255,255,255,0.1);
  --pill-inset-shadow: rgba(0,0,0,0.4);
  --pill-border: rgba(255,255,255,0.1);
  --pill-bg-1-hover: rgba(255,255,255,0.12);
  --pill-bg-2-hover: rgba(255,255,255,0.06);
  --pill-border-hover: rgba(255,255,255,0.25);
  --pill-shadow-hover: rgba(0,0,0,0.4);
  --pill-highlight-hover: rgba(255,255,255,0.2);
}

@keyframes alif-breathe {
  0%   { transform: translate(-50%, -50%) scale(1);   opacity: 0.5; }
  100% { transform: translate(-50%, -50%) scale(1.12); opacity: 0.8; }
}
@keyframes alif-marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
@keyframes alif-heartbeat {
  0%,100% { transform: scale(1);   filter: drop-shadow(0 0 4px rgba(239,68,68,0.5)); }
  15%,45% { transform: scale(1.25); filter: drop-shadow(0 0 10px rgba(239,68,68,0.9)); }
  30%     { transform: scale(1); }
}
.animate-alif-breathe   { animation: alif-breathe 8s ease-in-out infinite alternate; }
.animate-alif-marquee   { animation: alif-marquee 35s linear infinite; }
.animate-alif-heartbeat { animation: alif-heartbeat 2s cubic-bezier(0.25,1,0.5,1) infinite; }

.alif-footer-grid {
  background-size: 60px 60px;
  background-image:
    linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
}
.alif-footer-aurora {
  background: radial-gradient(
    circle at 50% 50%,
    rgba(70,112,245,0.2) 0%,
    rgba(99,102,241,0.15) 40%,
    transparent 70%
  );
}
.alif-glass-pill {
  background: linear-gradient(145deg, var(--pill-bg-1) 0%, var(--pill-bg-2) 100%);
  box-shadow: 0 10px 30px -10px var(--pill-shadow), inset 0 1px 1px var(--pill-highlight), inset 0 -1px 2px var(--pill-inset-shadow);
  border: 1px solid var(--pill-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
}
.alif-glass-pill:hover {
  background: linear-gradient(145deg, var(--pill-bg-1-hover) 0%, var(--pill-bg-2-hover) 100%);
  border-color: var(--pill-border-hover);
  box-shadow: 0 20px 40px -10px var(--pill-shadow-hover), inset 0 1px 1px var(--pill-highlight-hover);
}
.alif-giant-text {
  font-size: 28vw;
  line-height: 0.75;
  font-weight: 900;
  letter-spacing: -0.05em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(255,255,255,0.04);
  background: linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 60%);
  -webkit-background-clip: text;
  background-clip: text;
}
.alif-text-glow {
  background: linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.5) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 24px rgba(255,255,255,0.15));
}
`;

// ── MAGNETIC BUTTON ──────────────────────────────────────────────────────────
export type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: React.ElementType;
  };

const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef<HTMLElement>(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const element = localRef.current;
      if (!element) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          gsap.to(element, { x: x * 0.35, y: y * 0.35, rotationX: -y * 0.12, rotationY: x * 0.12, scale: 1.04, ease: "power2.out", duration: 0.4 });
        };
        const handleMouseLeave = () => {
          gsap.to(element, { x: 0, y: 0, rotationX: 0, rotationY: 0, scale: 1, ease: "elastic.out(1,0.3)", duration: 1.2 });
        };
        element.addEventListener("mousemove", handleMouseMove as EventListener);
        element.addEventListener("mouseleave", handleMouseLeave);
        return () => {
          element.removeEventListener("mousemove", handleMouseMove as EventListener);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    }, []);

    return (
      <Component
        ref={(node: HTMLElement) => {
          (localRef as React.MutableRefObject<HTMLElement | null>).current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) (forwardedRef as React.MutableRefObject<HTMLElement | null>).current = node;
        }}
        className={cn("cursor-pointer", className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

// ── MARQUEE CONTENT ───────────────────────────────────────────────────────────
const MarqueeItem = ({ lang }: { lang: "ru" | "en" }) => (
  <div className="flex items-center space-x-10 px-6">
    <span>{lang === "ru" ? "Инновационные IT решения" : "Innovative IT solutions"}</span>
    <span className="text-[#0046FD]/80">✦</span>
    <span>25+ IT-{lang === "ru" ? "продуктов" : "products"}</span>
    <span className="text-indigo-400/80">✦</span>
    <span>250+ {lang === "ru" ? "Специалистов" : "Specialists"}</span>
    <span className="text-[#0046FD]/80">✦</span>
    <span>{lang === "ru" ? "Таджикистан · Узбекистан" : "Tajikistan · Uzbekistan"}</span>
    <span className="text-indigo-400/80">✦</span>
    <span>150+ {lang === "ru" ? "Разработчиков" : "Developers"}</span>
    <span className="text-[#0046FD]/80">✦</span>
    <span>{lang === "ru" ? "5 лет на рынке" : "5 years on the market"}</span>
    <span className="text-indigo-400/80">✦</span>
  </div>
);

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export function CinematicFooter({ lang = "ru" }: { lang?: "ru" | "en" }) {
  const wrapperRef  = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const headingRef  = useRef<HTMLHeadingElement>(null);
  const linksRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !wrapperRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        giantTextRef.current,
        { y: "10vh", scale: 0.85, opacity: 0 },
        { y: "0vh", scale: 1, opacity: 1, ease: "power1.out",
          scrollTrigger: { trigger: wrapperRef.current, start: "top 80%", end: "bottom bottom", scrub: 1 } }
      );
      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15, ease: "power3.out",
          scrollTrigger: { trigger: wrapperRef.current, start: "top 40%", end: "bottom bottom", scrub: 1 } }
      );
    }, wrapperRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      <div
        ref={wrapperRef}
        className="relative h-screen w-full overflow-hidden"
      >
        <footer className="sticky bottom-0 left-0 flex h-screen w-full flex-col justify-between overflow-hidden text-white alif-footer-wrapper" style={{ WebkitTransform: "translateZ(0)", transform: "translateZ(0)" }}>


          {/* Giant bg text */}
          <div
            ref={giantTextRef}
            className="alif-giant-text absolute -bottom-[5vh] left-1/2 -translate-x-1/2 whitespace-nowrap z-0 pointer-events-none select-none"
          >
            ALIF
          </div>

          {/* Aurora glow */}
          <div className="alif-footer-aurora absolute left-1/2 top-1/2 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 animate-alif-breathe rounded-[50%] blur-[80px] pointer-events-none z-0" />

          {/* Marquee strip */}
          <div className="absolute top-12 left-0 w-full overflow-hidden border-y border-white/10 bg-zinc-950/70 backdrop-blur-md py-4 z-10 -rotate-1 scale-105 shadow-2xl">
            <div className="flex w-max animate-alif-marquee text-xs font-bold tracking-[0.25em] text-white/40 uppercase">
              <MarqueeItem lang={lang} /><MarqueeItem lang={lang} />
            </div>
          </div>

          {/* Center content */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 w-full max-w-5xl mx-auto">
            <h2
              ref={headingRef}
              className="text-5xl md:text-8xl font-black alif-text-glow tracking-tighter mb-4 text-center"
            >
              {lang === "ru" ? "Готовы начать?" : "Ready to start?"}
            </h2>
            <p className="text-white/40 text-lg mb-12 text-center font-medium">
              {lang === "ru" ? "Свяжитесь с нами и мы воплотим ваши идеи в жизнь" : "Contact us and we'll bring your ideas to life"}
            </p>

            <div ref={linksRef} className="flex flex-col items-center gap-6 w-full">
              {/* Primary CTAs */}
              <div className="flex flex-wrap justify-center gap-4">
                <MagneticButton
                  as="a"
                  href="mailto:partners@aliftech.net"
                  className="alif-glass-pill px-10 py-5 rounded-full text-white font-bold text-sm md:text-base flex items-center gap-3 group"
                >
                  <svg className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {lang === "ru" ? "Связаться с нами" : "Contact us"}
                </MagneticButton>

                <MagneticButton
                  as="a"
                  href="#career"
                  className="alif-glass-pill px-10 py-5 rounded-full text-white font-bold text-sm md:text-base flex items-center gap-3 group"
                >
                  <svg className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {lang === "ru" ? "Посмотреть вакансии" : "View vacancies"}
                </MagneticButton>
              </div>

              {/* Secondary links */}
              <div className="flex flex-wrap justify-center gap-3 md:gap-5 mt-2">
                {(lang === "ru"
                  ? [
                      { href: "/about",    label: "О компании" },
                      { href: "/services", label: "Услуги" },
                      { href: "/portfolio",label: "Продукты" },
                      { href: "/contacts", label: "Контакты" },
                    ]
                  : [
                      { href: "/about",    label: "About" },
                      { href: "/services", label: "Services" },
                      { href: "/portfolio",label: "Products" },
                      { href: "/contacts", label: "Contacts" },
                    ]
                ).map((link) => (
                  <MagneticButton
                    key={link.label}
                    as="a"
                    href={link.href}
                    className="alif-glass-pill px-6 py-3 rounded-full text-white/50 font-medium text-xs md:text-sm hover:text-white"
                  >
                    {link.label}
                  </MagneticButton>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="relative z-20 w-full pb-8 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="text-white/30 text-[10px] md:text-xs font-semibold tracking-widest uppercase order-2 md:order-1">
              © 2024 Alif Tech. {lang === "ru" ? "Все права защищены." : "All rights reserved."}
            </div>

            {/* Made with love */}
            <div className="alif-glass-pill px-6 py-3 rounded-full flex items-center gap-2 order-1 md:order-2 cursor-default">
              <span className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest">{lang === "ru" ? "Создано с" : "Made with"}</span>
              <span className="animate-alif-heartbeat text-sm text-red-500">❤</span>
              <span className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest">{lang === "ru" ? "командой" : "by"}</span>
              <span className="text-white font-black text-xs md:text-sm ml-1">Alif Tech</span>
            </div>

            {/* Contacts snippet */}
            <div className="text-white/30 text-[10px] md:text-xs font-medium order-3 text-center md:text-right leading-relaxed">
              <a href="tel:+992888882882" className="hover:text-white/60 transition-colors block">+992 888 88 28 82</a>
              <a href="mailto:partners@aliftech.net" className="hover:text-white/60 transition-colors block">partners@aliftech.net</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
