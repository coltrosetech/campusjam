"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      className="relative flex items-center justify-center"
      style={{ minHeight: "100vh", padding: "100px 24px 60px" }}
    >
      {/* Glow effects */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "20%",
          left: "20%",
          width: "400px",
          height: "400px",
          background: "rgba(59, 130, 246, 0.15)",
          borderRadius: "50%",
          filter: "blur(120px)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "20%",
          right: "20%",
          width: "400px",
          height: "400px",
          background: "rgba(139, 92, 246, 0.15)",
          borderRadius: "50%",
          filter: "blur(120px)",
        }}
      />

      <div
        className="text-center mx-auto transition-all"
        style={{
          maxWidth: "800px",
          transitionDuration: "1000ms",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(40px)",
        }}
      >
        {/* Badge */}
        <div
          className="glass inline-flex items-center"
          style={{
            gap: "8px",
            padding: "8px 20px",
            borderRadius: "999px",
            marginBottom: "32px",
          }}
        >
          <div
            className="animate-pulse"
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#4ade80",
              boxShadow: "0 0 8px #4ade80",
            }}
          />
          <span style={{ fontSize: "14px", color: "#c4b5fd" }}>Kayıtlar Açık</span>
        </div>

        {/* Title */}
        <h1
          className="font-black text-glow"
          style={{
            fontSize: "clamp(3.5rem, 10vw, 7rem)",
            lineHeight: 1.05,
            marginBottom: "24px",
          }}
        >
          <span
            className="block"
            style={{
              background: "linear-gradient(135deg, #60a5fa, #a78bfa, #e879f9)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Campus
          </span>
          <span
            className="block"
            style={{
              background: "linear-gradient(135deg, #a78bfa, #60a5fa, #22d3ee)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Jam
          </span>
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
            color: "rgba(255,255,255,0.5)",
            maxWidth: "560px",
            margin: "0 auto",
            lineHeight: 1.7,
            marginBottom: "16px",
          }}
        >
          48 saat, bir konu, sınırsız yaratıcılık.
          <br />
          Oyununu geliştir, sahneye çık!
        </p>

        {/* Event date */}
        <div
          className="glass inline-flex items-center"
          style={{
            gap: "10px",
            padding: "10px 20px",
            borderRadius: "12px",
            marginBottom: "40px",
          }}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            style={{ color: "#a78bfa" }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>
            27 Şubat &ndash; 1 Mart 2026 | 48 Saat
          </span>
        </div>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center"
          style={{ gap: "16px" }}
        >
          <Link
            href="/basvuru"
            className="btn-primary text-white font-bold"
            style={{
              padding: "16px 36px",
              fontSize: "18px",
              borderRadius: "16px",
              display: "inline-block",
            }}
          >
            Hemen Başvur
          </Link>
          <a
            href="#events"
            className="btn-secondary text-white font-semibold"
            style={{
              padding: "16px 36px",
              fontSize: "18px",
              borderRadius: "16px",
              color: "rgba(255,255,255,0.8)",
              display: "inline-block",
            }}
          >
            Etkinlikleri Gör
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="animate-bounce" style={{ marginTop: "60px" }}>
          <svg
            className="mx-auto"
            style={{ width: "24px", height: "24px", color: "rgba(255,255,255,0.25)" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
