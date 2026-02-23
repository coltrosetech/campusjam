"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const events = [
  {
    title: "Karaoke",
    emoji: "🎤",
    description:
      "Sahneye çık, mikrofonu kap ve en sevdiğin şarkıları söyle! Mola aralarının vazgeçilmez eğlencesi.",
    gradient: "linear-gradient(135deg, #ec4899, #9333ea)",
    color: "#ec4899",
    colorRgb: "236, 72, 153",
    particles: ["♪", "♫", "♬", "🎵", "🎶"],
  },
  {
    title: "Kahoot",
    emoji: "🧠",
    description:
      "Bilgi yarışmasına hazır mısın? Hızlı düşün, doğru cevapla ve liderlik tablosunda zirveye oyna!",
    gradient: "linear-gradient(135deg, #eab308, #ea580c)",
    color: "#eab308",
    colorRgb: "234, 179, 8",
    particles: ["⚡", "💡", "🔥", "✨", "⭐"],
  },
  {
    title: "Pinpon",
    emoji: "🏓",
    description:
      "Masada rakibini alt et! Tekli ve çiftli turnuva formatında heyecan dolu maçlar seni bekliyor.",
    gradient: "linear-gradient(135deg, #22c55e, #059669)",
    color: "#22c55e",
    colorRgb: "34, 197, 94",
    particles: ["🏓", "🔴", "💨", "⚡", "🏆"],
  },
  {
    title: "Kart Oyunları",
    emoji: "🃏",
    description:
      "Strateji ve şansın buluştuğu kart turnuvasında yeteneklerini göster. UNO ve daha fazlası!",
    gradient: "linear-gradient(135deg, #ef4444, #e11d48)",
    color: "#ef4444",
    colorRgb: "239, 68, 68",
    particles: ["🃏", "♠", "♥", "♦", "♣"],
  },
  {
    title: "10 Parmak Klavye",
    emoji: "⌨️",
    description:
      "Parmakların ne kadar hızlı? Dakikada kaç kelime yazabilirsin? Hız ve doğruluk yarışması!",
    gradient: "linear-gradient(135deg, #3b82f6, #0891b2)",
    color: "#3b82f6",
    colorRgb: "59, 130, 246",
    particles: ["⌨️", "💻", "⚡", "🚀", "💨"],
    link: "https://zenarena.collbrai.com",
    linkLabel: "Alıştırmaya Başla",
  },
];

interface Particle {
  id: number;
  x: number;
  y: number;
  char: string;
  size: number;
  duration: number;
  delay: number;
}

function EventCard({
  event,
  index,
}: {
  event: (typeof events)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const particleId = useRef(0);

  // Intersection observer for scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  // 3D tilt effect
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!innerRef.current) return;
    const rect = innerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y });
  }, []);

  // Spawn floating particles on hover
  useEffect(() => {
    if (!isHovered) return;
    const interval = setInterval(() => {
      const newParticle: Particle = {
        id: particleId.current++,
        x: 10 + Math.random() * 80,
        y: 100 + Math.random() * 10,
        char: event.particles[Math.floor(Math.random() * event.particles.length)],
        size: 12 + Math.random() * 14,
        duration: 1.5 + Math.random() * 1.5,
        delay: 0,
      };
      setParticles((prev) => [...prev.slice(-12), newParticle]);
    }, 300);
    return () => clearInterval(interval);
  }, [isHovered, event.particles]);

  // Clear particles when not hovered
  useEffect(() => {
    if (!isHovered) {
      const timeout = setTimeout(() => setParticles([]), 2000);
      return () => clearTimeout(timeout);
    }
  }, [isHovered]);

  const tiltX = isHovered ? (mousePos.y - 0.5) * -15 : 0;
  const tiltY = isHovered ? (mousePos.x - 0.5) * 15 : 0;
  const spotlightX = mousePos.x * 100;
  const spotlightY = mousePos.y * 100;

  return (
    <div
      ref={cardRef}
      className="relative"
      style={{
        perspective: "800px",
        transitionDuration: "700ms",
        transitionDelay: `${index * 100}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(60px)",
        transition: `opacity 700ms ${index * 100}ms, transform 700ms ${index * 100}ms`,
      }}
    >
      {/* Outer glow */}
      <div
        style={{
          position: "absolute",
          inset: "-8px",
          background: `radial-gradient(circle at ${spotlightX}% ${spotlightY}%, rgba(${event.colorRgb}, 0.3), transparent 70%)`,
          borderRadius: "28px",
          filter: "blur(24px)",
          opacity: isHovered ? 1 : 0,
          transition: "opacity 500ms",
          pointerEvents: "none",
        }}
      />

      <div
        ref={innerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setMousePos({ x: 0.5, y: 0.5 });
        }}
        style={{
          position: "relative",
          height: "100%",
          padding: "32px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          overflow: "hidden",
          cursor: "pointer",
          transformStyle: "preserve-3d",
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${isHovered ? 1.02 : 1})`,
          transition: "transform 200ms ease-out, background 300ms, border-color 300ms",
          borderColor: isHovered
            ? `rgba(${event.colorRgb}, 0.3)`
            : "rgba(255,255,255,0.08)",
        }}
      >
        {/* Cursor spotlight overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle 200px at ${spotlightX}% ${spotlightY}%, rgba(${event.colorRgb}, 0.12), transparent)`,
            opacity: isHovered ? 1 : 0,
            transition: "opacity 300ms",
            pointerEvents: "none",
          }}
        />

        {/* Animated top-border gradient line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "2px",
            background: event.gradient,
            opacity: isHovered ? 1 : 0,
            transition: "opacity 300ms",
            transformOrigin: "left",
            transform: `scaleX(${isHovered ? 1 : 0})`,
          }}
        />

        {/* Floating particles */}
        {particles.map((p) => (
          <span
            key={p.id}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              bottom: "0%",
              fontSize: `${p.size}px`,
              pointerEvents: "none",
              opacity: 0,
              animation: `floatUp ${p.duration}s ${p.delay}s ease-out forwards`,
              zIndex: 5,
            }}
          >
            {p.char}
          </span>
        ))}

        {/* Emoji icon */}
        <div
          style={{
            width: "64px",
            height: "64px",
            borderRadius: "16px",
            background: isHovered
              ? event.gradient
              : "rgba(255,255,255,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "30px",
            marginBottom: "24px",
            boxShadow: isHovered
              ? `0 8px 32px rgba(${event.colorRgb}, 0.35)`
              : "none",
            transition: "all 400ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            transform: isHovered
              ? "scale(1.15) rotate(-5deg) translateZ(20px)"
              : "scale(1) rotate(0deg) translateZ(0px)",
          }}
        >
          {event.emoji}
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: "22px",
            fontWeight: 800,
            color: isHovered ? event.color : "#ffffff",
            marginBottom: "12px",
            transition: "color 300ms",
            transform: "translateZ(10px)",
          }}
        >
          {event.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: "14px",
            color: "rgba(255,255,255,0.45)",
            lineHeight: 1.8,
            transform: "translateZ(5px)",
          }}
        >
          {event.description}
        </p>

        {/* CTA link button */}
        {event.link && (
          <a
            href={event.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              marginTop: "20px",
              padding: "10px 20px",
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: 600,
              color: "#fff",
              background: event.gradient,
              boxShadow: `0 4px 16px rgba(${event.colorRgb}, 0.3)`,
              transition: "all 0.3s ease",
              transform: "translateZ(10px)",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = `0 8px 24px rgba(${event.colorRgb}, 0.45)`;
              e.currentTarget.style.transform = "translateZ(10px) scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = `0 4px 16px rgba(${event.colorRgb}, 0.3)`;
              e.currentTarget.style.transform = "translateZ(10px) scale(1)";
            }}
          >
            {event.linkLabel}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </a>
        )}

        {/* Bottom gradient line */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: "32px",
            right: "32px",
            height: "2px",
            background: event.gradient,
            borderRadius: "999px",
            transform: `scaleX(${isHovered ? 1 : 0})`,
            transition: "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            transformOrigin: "center",
          }}
        />

        {/* Corner accent */}
        <div
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(${event.colorRgb}, 0.2), transparent)`,
            opacity: isHovered ? 1 : 0,
            transform: isHovered ? "scale(3)" : "scale(0)",
            transition: "all 600ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
}

export default function EventsSection() {
  return (
    <section id="events" style={{ padding: "128px 24px" }}>
      {/* Float animation keyframes */}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) scale(0.5) rotate(0deg);
            opacity: 0;
          }
          15% {
            opacity: 0.9;
          }
          100% {
            transform: translateY(-180px) scale(1) rotate(20deg);
            opacity: 0;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center" style={{ marginBottom: "72px" }}>
          <span
            className="font-semibold uppercase"
            style={{
              fontSize: "13px",
              color: "#a78bfa",
              letterSpacing: "0.2em",
              display: "inline-block",
              padding: "6px 16px",
              borderRadius: "999px",
              background: "rgba(167, 139, 250, 0.08)",
              border: "1px solid rgba(167, 139, 250, 0.15)",
            }}
          >
            Yan Etkinlikler
          </span>
          <h2
            className="text-white font-black"
            style={{ marginTop: "24px", fontSize: "clamp(2rem, 5vw, 3rem)" }}
          >
            48 Saatin Eğlencesi
          </h2>
          <p
            className="mx-auto"
            style={{
              marginTop: "16px",
              color: "rgba(255,255,255,0.35)",
              maxWidth: "520px",
              fontSize: "16px",
              lineHeight: 1.7,
            }}
          >
            Oyun geliştirirken mola aralarında seni bekleyen
            aktivitelerle enerjini yüksek tut
          </p>
        </div>

        {/* First row: 3 cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          style={{ gap: "24px", marginBottom: "24px" }}
        >
          {events.slice(0, 3).map((event, i) => (
            <EventCard key={event.title} event={event} index={i} />
          ))}
        </div>

        {/* Second row: 2 cards centered */}
        <div
          className="grid grid-cols-1 md:grid-cols-2"
          style={{ gap: "24px", maxWidth: "680px", margin: "0 auto" }}
        >
          {events.slice(3).map((event, i) => (
            <EventCard key={event.title} event={event} index={i + 3} />
          ))}
        </div>
      </div>
    </section>
  );
}
