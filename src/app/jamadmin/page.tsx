"use client";

import { useState, useEffect } from "react";
import AdminDashboard from "@/components/AdminDashboard";

const ADMIN_EMAIL = "jamadmin@dev.com";
const ADMIN_PASSWORD = "Jam2026!";
const SESSION_KEY = "campusjam_admin";

export default function JamAdminPage() {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setAuthed(sessionStorage.getItem(SESSION_KEY) === "true");
      setChecking(false);
    }
    setMounted(true);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "true");
      setAuthed(true);
    } else {
      setError("E-posta veya şifre hatalı.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setAuthed(false);
    setEmail("");
    setPassword("");
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "14px 16px",
    fontSize: "15px",
    color: "#fff",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px",
    outline: "none",
    transition: "all 0.3s ease",
  };

  const focusHandlers = {
    onFocus: (e: React.FocusEvent<HTMLInputElement>) => {
      e.currentTarget.style.borderColor = "rgba(139,92,246,0.5)";
      e.currentTarget.style.boxShadow = "0 0 20px rgba(139,92,246,0.15)";
    },
    onBlur: (e: React.FocusEvent<HTMLInputElement>) => {
      e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
      e.currentTarget.style.boxShadow = "none";
    },
  };

  if (checking) return null;

  // Authenticated: show dashboard
  if (authed) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#050510",
          padding: "40px 24px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <AdminDashboard onLogout={handleLogout} />
        </div>
      </div>
    );
  }

  // Login screen
  return (
    <div
      className="flex items-center justify-center"
      style={{ minHeight: "100vh", background: "#050510", padding: "24px" }}
    >
      {/* Glow effects */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "30%",
          left: "25%",
          width: "350px",
          height: "350px",
          background: "rgba(59, 130, 246, 0.1)",
          borderRadius: "50%",
          filter: "blur(120px)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "25%",
          right: "25%",
          width: "350px",
          height: "350px",
          background: "rgba(139, 92, 246, 0.1)",
          borderRadius: "50%",
          filter: "blur(120px)",
        }}
      />

      <div
        className="glass-strong"
        style={{
          width: "100%",
          maxWidth: "420px",
          padding: "40px 32px",
          borderRadius: "24px",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.6s ease",
        }}
      >
        {/* Logo / Header */}
        <div className="text-center" style={{ marginBottom: "32px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              margin: "0 auto 16px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #3b82f6, #7c3aed)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 24px rgba(124,58,237,0.3)",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0110 0v4" />
            </svg>
          </div>
          <h1
            className="font-bold"
            style={{
              fontSize: "24px",
              background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Admin Girişi
          </h1>
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)", marginTop: "8px" }}>
            Campus Jam Yönetim Paneli
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "16px" }}>
            <label
              style={{
                display: "block",
                fontSize: "14px",
                fontWeight: 500,
                color: "rgba(255,255,255,0.6)",
                marginBottom: "6px",
              }}
            >
              E-posta
            </label>
            <input
              type="email"
              placeholder="admin@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              style={inputStyle}
              {...focusHandlers}
              autoComplete="email"
            />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label
              style={{
                display: "block",
                fontSize: "14px",
                fontWeight: 500,
                color: "rgba(255,255,255,0.6)",
                marginBottom: "6px",
              }}
            >
              Şifre
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              style={inputStyle}
              {...focusHandlers}
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div
              style={{
                marginBottom: "16px",
                padding: "10px 14px",
                borderRadius: "10px",
                background: "rgba(248,113,113,0.1)",
                border: "1px solid rgba(248,113,113,0.2)",
                color: "#f87171",
                fontSize: "14px",
                textAlign: "center",
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="btn-primary text-white font-semibold"
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: "12px",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            Giriş Yap
          </button>
        </form>
      </div>
    </div>
  );
}
