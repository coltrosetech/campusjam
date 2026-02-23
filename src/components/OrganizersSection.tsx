"use client";

import { useEffect, useRef, useState } from "react";

const organizers = [
  {
    name: "Yusuf İhsan Gül",
    role: "GEDİK IEEE CS Başkanı",
    email: "yusuf.gull@collbrai.com",
    gradient: "linear-gradient(135deg, #3b82f6, #7c3aed)",
    colorRgb: "59, 130, 246",
  },
  {
    name: "Umutcan Durak",
    role: "Gedik DOT Başkan Yardımcısı",
    email: "umutcandurak1919@gmail.com",
    gradient: "linear-gradient(135deg, #7c3aed, #a855f7)",
    colorRgb: "124, 58, 237",
  },
  {
    name: "Hasan Buğra Tokcan",
    role: "GEDİK DOT Başkanı",
    email: "hasanbugra.personal@gmail.com",
    gradient: "linear-gradient(135deg, #a855f7, #ec4899)",
    colorRgb: "168, 85, 247",
  },
];

function OrganizerCard({
  person,
  index,
}: {
  person: (typeof organizers)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `all 600ms ${index * 120}ms ease`,
      }}
    >
      <div
        className="glass"
        style={{
          padding: "32px 28px",
          borderRadius: "20px",
          textAlign: "center",
          transition: "border-color 0.3s ease, background 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = `rgba(${person.colorRgb}, 0.25)`;
          e.currentTarget.style.background = "rgba(255,255,255,0.08)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
          e.currentTarget.style.background = "rgba(255,255,255,0.06)";
        }}
      >
        {/* Avatar */}
        <div
          style={{
            width: "64px",
            height: "64px",
            borderRadius: "20px",
            background: person.gradient,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "26px",
            fontWeight: 800,
            color: "#fff",
            margin: "0 auto 20px",
            boxShadow: `0 8px 24px rgba(${person.colorRgb}, 0.25)`,
          }}
        >
          {person.name.charAt(0)}
        </div>

        {/* Name */}
        <h3
          className="font-bold"
          style={{ fontSize: "18px", color: "#fff", marginBottom: "6px" }}
        >
          {person.name}
        </h3>

        {/* Role */}
        <p
          style={{
            fontSize: "14px",
            color: "rgba(255,255,255,0.45)",
            marginBottom: "20px",
            lineHeight: 1.5,
          }}
        >
          {person.role}
        </p>

        {/* Email button */}
        <a
          href={`mailto:${person.email}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 24px",
            borderRadius: "12px",
            fontSize: "14px",
            fontWeight: 600,
            color: "#fff",
            background: person.gradient,
            boxShadow: `0 4px 16px rgba(${person.colorRgb}, 0.25)`,
            textDecoration: "none",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = `0 8px 24px rgba(${person.colorRgb}, 0.4)`;
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = `0 4px 16px rgba(${person.colorRgb}, 0.25)`;
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
          İletişime Geç
        </a>
      </div>
    </div>
  );
}

export default function OrganizersSection() {
  return (
    <section style={{ padding: "128px 24px 64px" }}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center" style={{ marginBottom: "64px" }}>
          <span
            className="font-semibold uppercase"
            style={{
              fontSize: "13px",
              color: "#a78bfa",
              letterSpacing: "0.15em",
            }}
          >
            İletişim
          </span>
          <h2
            className="text-white font-black"
            style={{ marginTop: "16px", fontSize: "clamp(2rem, 5vw, 3rem)" }}
          >
            Organizatörler
          </h2>
          <p
            className="mx-auto"
            style={{
              marginTop: "16px",
              color: "rgba(255,255,255,0.35)",
              maxWidth: "460px",
              fontSize: "16px",
              lineHeight: 1.7,
            }}
          >
            Sorularınız için organizatörlerimize ulaşabilirsiniz
          </p>
        </div>

        {/* Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ gap: "24px" }}
        >
          {organizers.map((person, i) => (
            <OrganizerCard key={person.email} person={person} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
