"use client";

import { useState, useRef, useLayoutEffect } from "react";
import NeuralBackground from "@/components/ui/flow-field-background";
import { MobileMenuOverlay } from "@/components/ui/mobile-nav";
import { NavItem } from "@/components/ui/limelight-nav";
import { Home as HomeIcon, Briefcase, Wrench, Users2, Phone, ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface PageShellProps {
  activeIndex: number;
  children: (lang: "ru" | "en") => React.ReactNode;
}

const NAV_LABELS = {
  ru: { home: "Главное", portfolio: "Портфолио", services: "Услуги", about: "О нас", contacts: "Контакты" },
  en: { home: "Home", portfolio: "Portfolio", services: "Services", about: "About", contacts: "Contacts" },
};

const SERVICES_DROPDOWN = {
  ru: {
    specialty: [
      { label: "SaaS",                href: "/services/saas",               desc: "Облачные продукты" },
      { label: "Заказная разработка", href: "/services/custom-development",  desc: "Под ключ, от MVP" },
      { label: "Аутстафф",           href: "/services/outstaffing",          desc: "Команда за 5 дней" },
    ],
  },
  en: {
    specialty: [
      { label: "SaaS",               href: "/services/saas",               desc: "Cloud products" },
      { label: "Custom Development", href: "/services/custom-development",  desc: "Turnkey, from MVP" },
      { label: "Outstaffing",        href: "/services/outstaffing",         desc: "Team in 5 days" },
    ],
  },
};

// ── INLINE NAV WITH LIMELIGHT + SERVICES DROPDOWN ────────────────────────────

interface InlineNavProps {
  activeIndex: number;
  lang: "ru" | "en";
}

function InlineNav({ activeIndex, lang }: InlineNavProps) {
  const labels = NAV_LABELS[lang];
  const dropdown = SERVICES_DROPDOWN[lang];
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const NAV_ITEMS = [
    { id: "home",      icon: <HomeIcon className="w-5 h-5" />,  label: labels.home,      href: "/" },
    { id: "portfolio", icon: <Briefcase className="w-5 h-5" />, label: labels.portfolio, href: "/portfolio" },
    { id: "services",  icon: <Wrench className="w-5 h-5" />,    label: labels.services,  href: "/services",  hasDropdown: true },
    { id: "about",     icon: <Users2 className="w-5 h-5" />,    label: labels.about,     href: "/about" },
    { id: "contacts",  icon: <Phone className="w-5 h-5" />,     label: labels.contacts,  href: "/contacts" },
  ];

  // Limelight indicator
  const navRef = useRef<(HTMLElement | null)[]>([]);
  const limelightRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const el = navRef.current[activeIndex];
    const ll = limelightRef.current;
    if (!el || !ll) return;
    const newLeft = el.offsetLeft + el.offsetWidth / 2 - ll.offsetWidth / 2;
    ll.style.left = `${newLeft}px`;
    if (!ready) setTimeout(() => setReady(true), 50);
  }, [activeIndex, ready]);

  const openDropdown = () => {
    if (servicesTimer.current) clearTimeout(servicesTimer.current);
    setServicesOpen(true);
  };
  const closeDropdown = () => {
    servicesTimer.current = setTimeout(() => setServicesOpen(false), 120);
  };

  return (
    <nav className="relative inline-flex items-center h-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 px-2 shadow-xl">
      {NAV_ITEMS.map((item, index) => {
        const isActive = activeIndex === index;
        const baseClass = "relative z-20 flex h-full cursor-pointer items-center justify-center gap-2 px-4";
        const iconClass = `transition-all duration-200 ${isActive ? "opacity-100 text-white" : "opacity-40 text-white"}`;
        const labelClass = `text-xs font-semibold transition-all duration-200 hidden sm:block ${isActive ? "text-white opacity-100" : "text-white opacity-40"}`;

        if (item.hasDropdown) {
          return (
            <div
              key={item.id}
              className="relative h-full flex items-center"
              onMouseEnter={openDropdown}
              onMouseLeave={closeDropdown}
            >
              <Link
                href={item.href}
                ref={(el) => { navRef.current[index] = el; }}
                className={baseClass}
                aria-label={item.label}
                aria-haspopup="true"
                aria-expanded={servicesOpen}
              >
                <span className={iconClass}>{item.icon}</span>
                <span className={labelClass}>{item.label}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 hidden sm:block ${isActive ? "text-white opacity-60" : "text-white opacity-25"} ${servicesOpen ? "rotate-180" : ""}`} />
              </Link>

              {/* Dropdown panel */}
              {servicesOpen && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 rounded-2xl border border-white/10 shadow-2xl overflow-hidden z-50"
                  style={{ background: "rgba(9,9,11,0.92)", backdropFilter: "blur(20px)" }}
                  onMouseEnter={openDropdown}
                  onMouseLeave={closeDropdown}
                >
                  <div className="px-4 py-3">
                    {dropdown.specialty.map((s) => (
                      <Link
                        key={s.label}
                        href={s.href}
                        className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/[0.06] transition-colors group"
                      >
                        <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors">{s.label}</span>
                        <span className="text-[11px] text-white/30 group-hover:text-white/50 transition-colors">{s.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        }

        return (
          <Link
            key={item.id}
            href={item.href}
            ref={(el) => { navRef.current[index] = el; }}
            className={baseClass}
            aria-label={item.label}
          >
            <span className={iconClass}>{item.icon}</span>
            <span className={labelClass}>{item.label}</span>
          </Link>
        );
      })}

      {/* Limelight indicator */}
      <div
        ref={limelightRef}
        className={`absolute top-0 z-10 w-12 h-[4px] rounded-full bg-white shadow-[0_40px_15px_rgba(255,255,255,0.3)] ${ready ? "transition-[left] duration-300 ease-in-out" : ""}`}
        style={{ left: "-999px" }}
      >
        <div className="absolute left-[-30%] top-[4px] w-[160%] h-12 [clip-path:polygon(5%_100%,25%_0,75%_0,95%_100%)] bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
      </div>
    </nav>
  );
}

// ── PAGE SHELL ────────────────────────────────────────────────────────────────

export function PageShell({ activeIndex, children }: PageShellProps) {
  const [lang, setLang] = useState<"ru" | "en">("ru");
  const [mobileOpen, setMobileOpen] = useState(false);
  const labels = NAV_LABELS[lang];

  const NAV_ITEMS_MOBILE: NavItem[] = [
    { id: "home",      icon: <HomeIcon />,  label: labels.home,      href: "/" },
    { id: "portfolio", icon: <Briefcase />, label: labels.portfolio, href: "/portfolio" },
    { id: "services",  icon: <Wrench />,    label: labels.services,  href: "/services" },
    { id: "about",     icon: <Users2 />,    label: labels.about,     href: "/about" },
    { id: "contacts",  icon: <Phone />,     label: labels.contacts,  href: "/contacts" },
  ];

  return (
    <>
      {/* Fixed global neural canvas */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundColor: "#06080F" }} />
        <div
          className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[60vh] rounded-[50%] blur-[100px] pointer-events-none"
          style={{
            background: "radial-gradient(circle at 50% 50%, rgba(0,70,253,0.13) 0%, rgba(99,102,241,0.08) 45%, transparent 70%)",
            animation: "global-aurora-breathe 10s ease-in-out infinite alternate",
          }}
        />
        <div className="absolute inset-0 opacity-65">
          <NeuralBackground color="#0046FD" trailOpacity={0.07} particleCount={480} speed={0.65} />
        </div>
      </div>

      <div className="relative z-10 w-full overflow-hidden">
        {/* Navbar */}
        <header className="w-full absolute top-0 left-0 right-0 z-50">
          <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}>
            <div className="flex justify-between items-center py-6">
              <a href="/">
                <Image src="/logo-white.svg" alt="Alif Tech" width={126} height={36} />
              </a>

              <div className="hidden lg:flex items-center gap-4">
                <select
                  aria-label="Language"
                  value={lang}
                  onChange={(e) => setLang(e.target.value as "ru" | "en")}
                  className="bg-transparent outline-none cursor-pointer text-white text-sm font-medium px-2"
                >
                  <option value="ru" className="text-black">RU</option>
                  <option value="en" className="text-black">EN</option>
                </select>
                <InlineNav activeIndex={activeIndex} lang={lang} />
              </div>

              <button
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="lg:hidden text-white text-3xl font-medium leading-none w-10 h-10 flex items-center justify-center"
                onClick={() => setMobileOpen((o) => !o)}
              >
                {mobileOpen ? "×" : "≡"}
              </button>
            </div>
          </div>
        </header>

        {mobileOpen && (
          <MobileMenuOverlay items={NAV_ITEMS_MOBILE} lang={lang} setLang={setLang} onClose={() => setMobileOpen(false)} />
        )}

        {children(lang)}
      </div>
    </>
  );
}
