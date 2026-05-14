"use client";

import { useState } from "react";
import { PageShell } from "@/components/ui/page-shell";
import { CinematicFooter } from "@/components/ui/motion-footer";

const OFFICES = {
  ru: [
    { city: "Душанбе",  addr: "ул. Багаутдинова, 9",       landmark: "Ориентир: ресторан «Канд»",                     phone: "+992 888 88 28 82", email: "Partners@aliftech.net", hours: "По будням: 09:00 — 18:00", mapUrl: "https://yandex.ru/map-widget/v1/?ll=68.73484035%2C38.57725045&z=17&pt=68.73484035%2C38.57725045%2Cpm2rdl&lang=ru_RU" },
    { city: "Худжанд",  addr: "ул. Исмоили Сомони, 18",    landmark: "Ориентир: Детская стоматологическая поликлиника", phone: "+992 888 88 28 82", email: "Partners@aliftech.net", hours: "По будням: 09:00 — 18:00", mapUrl: "https://yandex.ru/map-widget/v1/?ll=69.62337800%2C40.28213900&z=18&pt=69.62337800%2C40.28213900%2Cpm2rdl&lang=ru_RU" },
  ],
  en: [
    { city: "Dushanbe", addr: "Bagautdinova St., 9",        landmark: "Landmark: restaurant «Kand»",                   phone: "+992 888 88 28 82", email: "Partners@aliftech.net", hours: "Weekdays: 09:00 — 18:00",    mapUrl: "https://yandex.ru/map-widget/v1/?ll=68.73484035%2C38.57725045&z=17&pt=68.73484035%2C38.57725045%2Cpm2rdl&lang=ru_RU" },
    { city: "Khujand",  addr: "Ismoili Somoni St., 18",     landmark: "Landmark: Children's Dental Clinic",            phone: "+992 888 88 28 82", email: "Partners@aliftech.net", hours: "Weekdays: 09:00 — 18:00",    mapUrl: "https://yandex.ru/map-widget/v1/?ll=69.62337800%2C40.28213900&z=18&pt=69.62337800%2C40.28213900%2Cpm2rdl&lang=ru_RU" },
  ],
};

const T = {
  ru: {
    badge: "Контакты", heading: "Свяжитесь с нами", sub: "Расскажите нам о своём проекте — мы ответим в течение 24 часов",
    officesBadge: "Наши офисы", officesHeading: "Связаться с нами",
    addrLabel: "Адрес", landmarkLabel: "Ориентир", hoursLabel: "Режим работы",
    formBadge: "Написать нам", formHeading: "Отправить заявку", formSub: "Расскажите о вашем проекте — мы свяжемся в течение 24 часов",
    formName: "Ваше имя", formEmail: "Email", formPhone: "Телефон", formCompany: "Компания", formMessage: "Расскажите о проекте", formSubmit: "Отправить заявку",
    formSuccessTitle: "Заявка отправлена", formSuccess: "Спасибо! Мы свяжемся с вами в течение 24 часов.",
    phoneLabel: "Телефон", emailLabel: "Email для партнёров", telegramLabel: "Telegram",
  },
  en: {
    badge: "Contacts", heading: "Get in touch", sub: "Tell us about your project — we'll respond within 24 hours",
    officesBadge: "Our offices", officesHeading: "Contact us",
    addrLabel: "Address", landmarkLabel: "Landmark", hoursLabel: "Working hours",
    formBadge: "Write to us", formHeading: "Send a request", formSub: "Tell us about your project — we'll get back to you within 24 hours",
    formName: "Your name", formEmail: "Email", formPhone: "Phone", formCompany: "Company", formMessage: "Tell us about your project", formSubmit: "Send request",
    formSuccessTitle: "Request sent", formSuccess: "Thank you! We'll get back to you within 24 hours.",
    phoneLabel: "Phone", emailLabel: "Partner inquiries", telegramLabel: "Telegram",
  },
};

const inputClass = "w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0046FD] focus:outline-none focus:ring-2 focus:ring-[#0046FD]/10 text-[#202D57] text-sm bg-white transition-all";

function ContactForm({ t }: { t: typeof T["ru"] }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).catch(() => {});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6 bg-[#EFF6FF]">
          <svg className="w-10 h-10 text-[#0046FD]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-[#202D57] mb-2">{t.formSuccessTitle}</h3>
        <p className="text-[#475569] text-sm">{t.formSuccess}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="text-xs font-semibold text-[#475569] uppercase tracking-wide mb-2 block">{t.formName}</label>
          <input id="contact-name" type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className={inputClass} />
        </div>
        <div>
          <label htmlFor="contact-email" className="text-xs font-semibold text-[#475569] uppercase tracking-wide mb-2 block">{t.formEmail}</label>
          <input id="contact-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className={inputClass} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-phone" className="text-xs font-semibold text-[#475569] uppercase tracking-wide mb-2 block">{t.formPhone}</label>
          <input id="contact-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label htmlFor="contact-company" className="text-xs font-semibold text-[#475569] uppercase tracking-wide mb-2 block">{t.formCompany}</label>
          <input id="contact-company" type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="text-xs font-semibold text-[#475569] uppercase tracking-wide mb-2 block">{t.formMessage}</label>
        <textarea id="contact-message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows={5} className={`${inputClass} resize-none`} />
      </div>
      <button type="submit" className="w-full py-4 rounded-xl font-bold text-white text-base hover:opacity-90 transition-opacity flex items-center justify-center gap-2" style={{ background: "#0046FD" }}>
        {t.formSubmit}
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="m12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" /></svg>
      </button>
    </form>
  );
}

export default function Contacts() {
  return (
    <PageShell activeIndex={4}>
      {(lang) => {
        const t = T[lang];
        const offices = OFFICES[lang];
        return (
          <>
            {/* Hero */}
            <div className="pt-32 pb-20">
              <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }}>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
                  <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">{t.badge}</span>
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter text-white leading-[0.92]">{t.heading}</h1>
                <p className="text-zinc-400 text-xl max-w-lg mt-4">{t.sub}</p>
              </div>
            </div>

            {/* Offices */}
            <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }} className="py-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0046FD]/20 bg-[#EFF6FF] px-4 py-1.5 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0046FD]" />
                <span className="text-[#0046FD] text-xs font-semibold uppercase tracking-wider">{t.officesBadge}</span>
              </div>
              <h2 className="text-4xl font-bold text-white mb-8">{t.officesHeading}</h2>
              <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] overflow-hidden">
                <div className="grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
                  {offices.map((o) => (
                    <div key={o.city}>
                      <div className="px-10 py-8 space-y-4">
                        <div className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-[#0046FD] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                          </svg>
                          <h3 className="text-2xl font-bold text-[#202D57]">{o.city}</h3>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#202D57] uppercase tracking-wider mb-1">{t.addrLabel}</p>
                          <p className="text-[#475569] text-sm">{o.addr}</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#202D57] uppercase tracking-wider mb-1">{t.landmarkLabel}</p>
                          <p className="text-[#475569] text-sm">{o.landmark}</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#202D57] uppercase tracking-wider mb-1">{t.hoursLabel}</p>
                          <p className="text-[#475569] text-sm">{o.hours}</p>
                        </div>
                      </div>
                      <iframe
                        src={o.mapUrl}
                        className="h-52 w-full border-0"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        sandbox="allow-scripts allow-same-origin"
                        title={`Map ${o.city}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div style={{ width: "85%", maxWidth: "1400px", margin: "0 auto" }} className="py-10">
              <div className="bg-white rounded-[2rem] shadow-[0_16px_64px_rgba(0,0,0,0.18)] px-10 pt-10 pb-10">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#0046FD]/20 bg-[#EFF6FF] px-4 py-1.5 mb-5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0046FD]" />
                      <span className="text-[#0046FD] text-xs font-semibold uppercase tracking-wider">{t.formBadge}</span>
                    </div>
                    <h2 className="text-4xl font-bold text-[#202D57] mb-3">{t.formHeading}</h2>
                    <p className="text-[#475569] text-sm mb-8">{t.formSub}</p>
                    <div className="space-y-4">
                      <a href="tel:+992888882882" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#0046FD]">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#202D57] uppercase tracking-wider">{t.phoneLabel}</p>
                          <p className="text-[#475569] text-sm">+992 888 88 28 82</p>
                        </div>
                      </a>
                      <a href="mailto:partners@aliftech.net" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#0046FD]">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#202D57] uppercase tracking-wider">{t.emailLabel}</p>
                          <p className="text-[#475569] text-sm">partners@aliftech.net</p>
                        </div>
                      </a>
                      <a href="https://t.me/aliftech" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#0046FD]">
                          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L6.4 13.28l-2.97-.924c-.645-.204-.657-.645.136-.953l11.57-4.461c.537-.194 1.006.131.758.279z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#202D57] uppercase tracking-wider">{t.telegramLabel}</p>
                          <p className="text-[#475569] text-sm">@aliftech</p>
                        </div>
                      </a>
                    </div>
                  </div>
                  <ContactForm t={t} />
                </div>
              </div>
            </div>

            <CinematicFooter lang={lang} />
          </>
        );
      }}
    </PageShell>
  );
}
