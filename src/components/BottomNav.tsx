"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const SECTIONS = ["events", "about", "faq"] as const;

interface NavItem {
  label: string;
  href: string;
  section?: string;
  icon: (active: boolean) => React.ReactNode;
  isCta?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Ana Sayfa",
    href: "/",
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    label: "Etkinlikler",
    href: "/#events",
    section: "events",
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.8} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    label: "Başvur",
    href: "/basvuru",
    isCta: true,
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
  },
  {
    label: "Hakkında",
    href: "/#about",
    section: "about",
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.8} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    ),
  },
  {
    label: "SSS",
    href: "/#faq",
    section: "faq",
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.8} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
];

export default function BottomNav() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Scroll spy for home page sections
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight / 3;

      let current = "";
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const isActive = (item: NavItem): boolean => {
    // CTA: active on /basvuru
    if (item.isCta) return pathname === "/basvuru";
    // Section links: active when on home page and section is visible
    if (item.section) return pathname === "/" && activeSection === item.section;
    // Home: active when on home page and no section is scrolled into
    if (item.href === "/") return pathname === "/" && !activeSection;
    return false;
  };

  const handleClick = (e: React.MouseEvent, item: NavItem) => {
    // If we're on home page and it's a section link, smooth scroll
    if (pathname === "/" && item.section) {
      e.preventDefault();
      const el = document.getElementById(item.section);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
    // If it's the home link and we're already on home, scroll to top
    if (pathname === "/" && item.href === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50"
      style={{
        opacity: mounted ? 1 : 0,
        transform: mounted ? "translateY(0)" : "translateY(100%)",
        transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <div
        style={{
          margin: "0 8px 8px",
          padding: "8px 4px",
          paddingBottom: "calc(8px + env(safe-area-inset-bottom, 0px))",
          borderRadius: "20px",
          background: "rgba(10, 10, 30, 0.75)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 -4px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        }}
      >
        <div className="flex items-end justify-around">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);

            if (item.isCta) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleClick(e, item)}
                  className="flex flex-col items-center"
                  style={{
                    position: "relative",
                    marginTop: "-18px",
                    textDecoration: "none",
                  }}
                >
                  {/* Floating CTA button */}
                  <div
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: active
                        ? "linear-gradient(135deg, #3b82f6, #7c3aed, #a855f7)"
                        : "linear-gradient(135deg, #3b82f6, #7c3aed)",
                      boxShadow: active
                        ? "0 8px 28px rgba(124,58,237,0.5), 0 0 20px rgba(124,58,237,0.2)"
                        : "0 6px 20px rgba(124,58,237,0.35)",
                      color: "#fff",
                      transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                      transform: active ? "scale(1.08)" : "scale(1)",
                    }}
                  >
                    {item.icon(active)}
                  </div>
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 600,
                      marginTop: "4px",
                      color: active ? "#a78bfa" : "rgba(255,255,255,0.4)",
                      transition: "color 0.3s ease",
                    }}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleClick(e, item)}
                className="flex flex-col items-center"
                style={{
                  padding: "6px 0",
                  minWidth: "60px",
                  textDecoration: "none",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    color: active ? "#a78bfa" : "rgba(255,255,255,0.35)",
                    transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                    transform: active ? "scale(1.1) translateY(-2px)" : "scale(1)",
                  }}
                >
                  {item.icon(active)}
                </div>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: active ? 600 : 500,
                    marginTop: "4px",
                    color: active ? "#a78bfa" : "rgba(255,255,255,0.35)",
                    transition: "color 0.3s ease",
                  }}
                >
                  {item.label}
                </span>
                {/* Active indicator dot */}
                {active && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: "0px",
                      width: "4px",
                      height: "4px",
                      borderRadius: "50%",
                      background: "#a78bfa",
                      boxShadow: "0 0 8px rgba(167,139,250,0.6)",
                      animation: "bottomNavDotIn 0.3s ease",
                    }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes bottomNavDotIn {
          from { transform: scale(0); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </nav>
  );
}
