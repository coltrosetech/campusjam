"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        padding: "16px 24px",
        background: scrolled ? "rgba(5, 5, 16, 0.8)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center" style={{ gap: "10px" }}>
          <Image
            src="/CampusJamLogo.png"
            alt="Campus Jam Logo"
            width={40}
            height={40}
            style={{ borderRadius: "10px" }}
          />
          <span className="text-white font-bold" style={{ fontSize: "20px", letterSpacing: "-0.02em" }}>
            Campus<span style={{ color: "#a78bfa" }}>Jam</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center" style={{ gap: "4px" }}>
          {[
            { label: "Etkinlikler", href: "#events" },
            { label: "Hakkında", href: "#about" },
            { label: "SSS", href: "#faq" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors"
              style={{
                padding: "8px 16px",
                fontSize: "14px",
                color: "rgba(255,255,255,0.6)",
                borderRadius: "8px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "rgba(255,255,255,0.9)";
                e.currentTarget.style.background = "rgba(255,255,255,0.06)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(255,255,255,0.6)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/basvuru"
            className="btn-primary text-white font-semibold"
            style={{
              marginLeft: "16px",
              padding: "10px 24px",
              fontSize: "14px",
              borderRadius: "12px",
            }}
          >
            Başvur
          </Link>
        </div>
      </div>
    </nav>
  );
}
