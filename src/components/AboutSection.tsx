"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "48", label: "Saat" },
  { value: "1", label: "Konu" },
  { value: "∞", label: "Yaratıcılık" },
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" style={{ padding: "128px 24px" }} className="relative">
      {/* Background glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          background: "rgba(124, 58, 237, 0.08)",
          borderRadius: "50%",
          filter: "blur(150px)",
        }}
      />

      <div
        ref={ref}
        className="max-w-5xl mx-auto transition-all"
        style={{
          transitionDuration: "1000ms",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
        }}
      >
        {/* Glass card */}
        <div
          className="glass-strong relative"
          style={{ padding: "clamp(32px, 5vw, 48px)", borderRadius: "24px" }}
        >
          <div className="grid md:grid-cols-2 items-center" style={{ gap: "48px" }}>
            {/* Left: Text */}
            <div>
              <span
                className="font-semibold uppercase"
                style={{ fontSize: "13px", color: "#a78bfa", letterSpacing: "0.15em" }}
              >
                Hakkında
              </span>
              <h2
                className="text-white font-black"
                style={{
                  marginTop: "16px",
                  fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                  lineHeight: 1.2,
                }}
              >
                Campus Jam
                <br />
                <span
                  style={{
                    background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Nedir?
                </span>
              </h2>
              <p
                style={{
                  marginTop: "24px",
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.8,
                  fontSize: "15px",
                }}
              >
                Campus Jam, 48 saat boyunca süren bir Game Jam etkinliğidir.
                Katılımcılar, etkinlik başladığında açıklanan konu başlığı
                üzerinde sıfırdan bir oyun geliştirirler. Yaratıcılığını konuştur,
                takımınla birlikte hayal ettiğin oyunu hayata geçir!
              </p>
              <p
                style={{
                  marginTop: "16px",
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.8,
                  fontSize: "15px",
                }}
              >
                27 Şubat &ndash; 1 Mart 2026 tarihleri arasında gerçekleşecek
                etkinlik,{" "}
                <span style={{ color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>
                  Gedik IEEE Computer Society
                </span>{" "}
                ve{" "}
                <span style={{ color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>
                  Gedik Dijital Oyun Tasarımı (DOT) Kulübü
                </span>{" "}
                iş birliğiyle düzenlenmektedir.
              </p>
            </div>

            {/* Right: Stats */}
            <div
              className="grid grid-cols-3"
              style={{ gap: "16px" }}
            >
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="glass text-center transition-all"
                  style={{
                    padding: "28px 12px",
                    borderRadius: "16px",
                    transitionDuration: "500ms",
                    transitionDelay: `${400 + i * 100}ms`,
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0)" : "translateY(24px)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                  }}
                >
                  <div
                    className="font-black"
                    style={{
                      fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                      background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div style={{ marginTop: "8px", fontSize: "13px", color: "rgba(255,255,255,0.35)" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
