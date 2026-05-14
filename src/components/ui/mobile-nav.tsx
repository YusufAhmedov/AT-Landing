"use client";

import { NavItem } from "@/components/ui/limelight-nav";

type Props = {
  items: NavItem[];
  lang: "ru" | "en";
  setLang: (l: "ru" | "en") => void;
  onClose: () => void;
};

export function MobileMenuOverlay({ items, lang, setLang, onClose }: Props) {
  return (
    <div className="lg:hidden fixed inset-0 z-40 bg-zinc-950/97 backdrop-blur-xl flex flex-col overflow-y-auto">
      <div className="pt-20 pb-10" style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}>
        <nav className="flex flex-col gap-1 mt-8">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.href ?? "#"}
              className="flex items-center gap-4 text-white text-xl font-semibold py-4 border-b border-white/10 hover:text-white/70 transition-colors"
              onClick={onClose}
            >
              <span className="w-6 h-6 opacity-70">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-10 flex gap-3">
          {(["ru", "en"] as const).map((l) => (
            <button
              key={l}
              onClick={() => { setLang(l); onClose(); }}
              className={`px-5 py-2 rounded-full text-sm font-bold uppercase transition-all ${lang === l ? "bg-white text-zinc-950" : "text-white/40 border border-white/20"}`}
            >{l}</button>
          ))}
        </div>

        <div className="mt-10 space-y-3">
          <a href="tel:+992888882882" className="flex items-center gap-3 text-white/50 text-sm hover:text-white transition-colors" onClick={onClose}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
            </svg>
            +992 888 88 28 82
          </a>
          <a href="mailto:partners@aliftech.net" className="flex items-center gap-3 text-white/50 text-sm hover:text-white transition-colors" onClick={onClose}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            partners@aliftech.net
          </a>
        </div>
      </div>
    </div>
  );
}
