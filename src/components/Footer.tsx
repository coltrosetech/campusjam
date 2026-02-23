"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "48px 24px",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between" style={{ gap: "24px" }}>
        {/* Logo */}
        <div className="flex items-center" style={{ gap: "8px" }}>
          <Image
            src="/CampusJamLogo.png"
            alt="Campus Jam Logo"
            width={32}
            height={32}
            style={{ borderRadius: "8px" }}
          />
          <span className="font-semibold" style={{ color: "rgba(255,255,255,0.5)" }}>
            Campus<span style={{ color: "rgba(167, 139, 250, 0.5)" }}>Jam</span>
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center" style={{ gap: "24px", fontSize: "14px" }}>
          {[
            { label: "Etkinlikler", href: "#events" },
            { label: "Hakkında", href: "#about" },
            { label: "SSS", href: "#faq" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors"
              style={{ color: "rgba(255,255,255,0.3)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.3)")}
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/basvuru"
            className="transition-colors"
            style={{ color: "rgba(255,255,255,0.3)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.3)")}
          >
            Başvur
          </Link>
        </div>

        {/* Copyright */}
        <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.2)" }}>
          &copy; 2026 Campus Jam
        </p>
      </div>
    </footer>
  );
}
