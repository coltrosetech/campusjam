"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Game Jam nedir?",
    a: "Game Jam, belirli bir süre içinde (bizde 48 saat) verilen bir konu başlığı üzerinde sıfırdan oyun geliştirdiğiniz bir etkinliktir.",
  },
  {
    q: "Etkinliğe kimler katılabilir?",
    a: "Tüm üniversite öğrencileri katılabilir. Herhangi bir bölüm veya sınıf kısıtlaması yoktur.",
  },
  {
    q: "Takım olarak mı katılıyoruz?",
    a: "Takım zorunluluğu yoktur. Bireysel veya takım olarak katılabilirsiniz. Başvuru formunda tercihlerinizi belirtmeniz yeterli.",
  },
  {
    q: "Hangi oyun motoru veya dili kullanabiliriz?",
    a: "İstediğiniz oyun motorunu ve programlama dilini kullanabilirsiniz. Unity, Unreal, Godot, ya da kendi motorunuz, tamamen size kalmış!",
  },
  {
    q: "Konu başlığı ne zaman açıklanacak?",
    a: "Konu başlığı etkinliğin başlangıcında, 27 Şubat'ta açıklanacaktır.",
  },
];

function FAQItem({ faq }: { faq: (typeof faqs)[0] }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="glass transition-colors overflow-hidden"
      style={{
        borderRadius: "16px",
        borderColor: open ? "rgba(167, 139, 250, 0.2)" : undefined,
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left"
        style={{ padding: "20px 24px" }}
      >
        <span className="text-white font-medium" style={{ paddingRight: "16px", fontSize: "15px" }}>
          {faq.q}
        </span>
        <svg
          className="shrink-0 transition-transform"
          style={{
            width: "20px",
            height: "20px",
            color: "#a78bfa",
            transitionDuration: "300ms",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className="grid transition-all"
        style={{
          transitionDuration: "300ms",
          gridTemplateRows: open ? "1fr" : "0fr",
        }}
      >
        <div className="overflow-hidden">
          <p
            style={{
              padding: "0 24px 20px",
              fontSize: "14px",
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.7,
            }}
          >
            {faq.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  return (
    <section id="faq" style={{ padding: "128px 24px" }}>
      <div className="max-w-3xl mx-auto">
        <div className="text-center" style={{ marginBottom: "64px" }}>
          <span
            className="font-semibold uppercase"
            style={{ fontSize: "13px", color: "#a78bfa", letterSpacing: "0.15em" }}
          >
            Merak Edilenler
          </span>
          <h2
            className="text-white font-black"
            style={{ marginTop: "16px", fontSize: "clamp(2rem, 5vw, 3rem)" }}
          >
            Sıkça Sorulan Sorular
          </h2>
        </div>

        <div className="flex flex-col" style={{ gap: "12px" }}>
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
