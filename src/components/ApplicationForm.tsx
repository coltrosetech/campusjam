"use client";

import { useState, useEffect } from "react";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  studentId: string;
  department: string;
  portfolio: string;
  expertise: string[];
  gameEngines: string[];
  experienceLevel: string;
  hasTeam: string;
  wantsTeam: string;
  fullParticipation: string;
  dietaryNeeds: string;
  expectations: string;
}

const STEPS = [
  "Kişisel Bilgiler",
  "Yetenekler & Rol",
  "Takım Durumu",
  "Lojistik & Beklentiler",
];

const EXPERTISE_OPTIONS = [
  "Yazılım",
  "Tasarım",
  "Ses",
  "3D Model",
  "Hikaye Yazımı",
];

const ENGINE_OPTIONS = ["Unity", "Unreal", "Godot", "Diğer"];

const EXPERIENCE_LEVELS = [
  { value: "beginner", label: "Başlangıç" },
  { value: "intermediate", label: "Orta" },
  { value: "advanced", label: "İleri" },
];

export default function ApplicationForm() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [animating, setAnimating] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    studentId: "",
    department: "",
    portfolio: "",
    expertise: [],
    gameEngines: [],
    experienceLevel: "",
    hasTeam: "",
    wantsTeam: "",
    fullParticipation: "",
    dietaryNeeds: "",
    expectations: "",
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const updateField = (field: keyof FormData, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const toggleArrayField = (field: "expertise" | "gameEngines", value: string) => {
    setFormData((prev) => {
      const arr = prev[field];
      return {
        ...prev,
        [field]: arr.includes(value)
          ? arr.filter((v) => v !== value)
          : [...arr, value],
      };
    });
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateStep = (s: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (s === 0) {
      if (!formData.fullName.trim()) newErrors.fullName = "Ad soyad zorunludur.";
      if (!formData.email.trim()) {
        newErrors.email = "E-posta zorunludur.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Geçerli bir e-posta adresi girin.";
      }
      if (!formData.phone.trim()) newErrors.phone = "Telefon numarası zorunludur.";
      if (!formData.studentId.trim()) newErrors.studentId = "Okul numarası zorunludur.";
      if (!formData.department.trim()) newErrors.department = "Bölüm / Sınıf zorunludur.";
    }

    if (s === 1) {
      if (formData.expertise.length === 0)
        newErrors.expertise = "En az bir uzmanlık alanı seçin.";
      if (formData.gameEngines.length === 0)
        newErrors.gameEngines = "En az bir oyun motoru seçin.";
      if (!formData.experienceLevel)
        newErrors.experienceLevel = "Deneyim seviyesi seçin.";
    }

    if (s === 2) {
      if (!formData.hasTeam) newErrors.hasTeam = "Bu alanı seçmeniz gerekiyor.";
      if (formData.hasTeam === "no" && !formData.wantsTeam)
        newErrors.wantsTeam = "Bu alanı seçmeniz gerekiyor.";
    }

    if (s === 3) {
      if (!formData.fullParticipation)
        newErrors.fullParticipation = "Bu alanı seçmeniz gerekiyor.";
      if (!formData.expectations.trim())
        newErrors.expectations = "Beklentilerinizi yazmanız gerekiyor.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const goNext = () => {
    if (animating) return;
    if (!validateStep(step)) return;
    setDirection("next");
    setAnimating(true);
    setTimeout(() => {
      setStep((s) => s + 1);
      setAnimating(false);
    }, 300);
  };

  const goPrev = () => {
    if (animating || step === 0) return;
    setDirection("prev");
    setAnimating(true);
    setTimeout(() => {
      setStep((s) => s - 1);
      setAnimating(false);
    }, 300);
  };

  const handleSubmit = async () => {
    if (!validateStep(step)) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        setErrors({ submit: data.error || "Bir hata oluştu." });
        setSubmitting(false);
        return;
      }

      setSubmitted(true);
    } catch {
      setErrors({ submit: "Bağlantı hatası. Lütfen tekrar deneyin." });
      setSubmitting(false);
    }
  };

  const getStepStyle = (): React.CSSProperties => {
    if (animating) {
      return {
        opacity: 0,
        transform: direction === "next" ? "translateX(-40px)" : "translateX(40px)",
        transition: "all 0.3s ease",
      };
    }
    return {
      opacity: 1,
      transform: "translateX(0)",
      transition: "all 0.3s ease",
    };
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 16px",
    fontSize: "15px",
    color: "#fff",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px",
    outline: "none",
    transition: "all 0.3s ease",
  };

  const inputFocusHandlers = {
    onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      e.currentTarget.style.borderColor = "rgba(139,92,246,0.5)";
      e.currentTarget.style.boxShadow = "0 0 20px rgba(139,92,246,0.15)";
    },
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
      e.currentTarget.style.boxShadow = "none";
    },
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "14px",
    fontWeight: 500,
    color: "rgba(255,255,255,0.7)",
    marginBottom: "6px",
  };

  const errorStyle: React.CSSProperties = {
    fontSize: "13px",
    color: "#f87171",
    marginTop: "4px",
  };

  // Success screen
  if (submitted) {
    return (
      <div
        className="text-center"
        style={{
          opacity: mounted ? 1 : 0,
          transition: "all 0.5s ease",
          padding: "60px 20px",
        }}
      >
        <div
          style={{
            width: "80px",
            height: "80px",
            margin: "0 auto 24px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #4ade80, #22d3ee)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: "successPop 0.5s ease",
          }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h2
          className="font-bold"
          style={{
            fontSize: "28px",
            marginBottom: "12px",
            background: "linear-gradient(135deg, #4ade80, #22d3ee)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Başvurun Alındı!
        </h2>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "16px", maxWidth: "400px", margin: "0 auto", lineHeight: 1.6 }}>
          Başvurunuz başarıyla kaydedildi. Değerlendirme sonuçları e-posta ile
          bildirilecektir.
        </p>
        <a
          href="/"
          className="btn-primary inline-block text-white font-semibold"
          style={{ marginTop: "32px", padding: "12px 32px", borderRadius: "12px", fontSize: "15px" }}
        >
          Ana Sayfaya Dön
        </a>
        <style>{`
          @keyframes successPop {
            0% { transform: scale(0); opacity: 0; }
            60% { transform: scale(1.2); }
            100% { transform: scale(1); opacity: 1; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div
      style={{
        opacity: mounted ? 1 : 0,
        transform: mounted ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.8s ease",
      }}
    >
      {/* Progress bar */}
      <div style={{ marginBottom: "40px" }}>
        <div className="flex items-center justify-between" style={{ marginBottom: "12px" }}>
          {STEPS.map((label, i) => (
            <div
              key={label}
              className="flex items-center"
              style={{ gap: "8px", flex: i < STEPS.length - 1 ? 1 : "none" }}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                  fontWeight: 600,
                  flexShrink: 0,
                  transition: "all 0.3s ease",
                  background:
                    i <= step
                      ? "linear-gradient(135deg, #3b82f6, #7c3aed)"
                      : "rgba(255,255,255,0.06)",
                  color: i <= step ? "#fff" : "rgba(255,255,255,0.4)",
                  boxShadow:
                    i <= step ? "0 4px 16px rgba(124,58,237,0.3)" : "none",
                }}
              >
                {i < step ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              {i < STEPS.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: "2px",
                    borderRadius: "1px",
                    transition: "all 0.3s ease",
                    background:
                      i < step
                        ? "linear-gradient(90deg, #3b82f6, #7c3aed)"
                        : "rgba(255,255,255,0.08)",
                  }}
                />
              )}
            </div>
          ))}
        </div>
        <div className="hidden sm:flex justify-between">
          {STEPS.map((label, i) => (
            <span
              key={label}
              style={{
                fontSize: "12px",
                color: i <= step ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.3)",
                transition: "color 0.3s ease",
                textAlign: "center",
                width: i === 0 || i === STEPS.length - 1 ? "auto" : undefined,
              }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Step content */}
      <div style={{ minHeight: "320px", ...getStepStyle() }}>
        {/* Step 1: Kişisel Bilgiler */}
        {step === 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label style={labelStyle}>
                Ad Soyad <span style={{ color: "#a78bfa" }}>*</span>
              </label>
              <input
                type="text"
                placeholder="Adınız Soyadınız"
                value={formData.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                style={inputStyle}
                {...inputFocusHandlers}
              />
              {errors.fullName && <p style={errorStyle}>{errors.fullName}</p>}
            </div>
            <div>
              <label style={labelStyle}>
                E-posta <span style={{ color: "#a78bfa" }}>*</span>
              </label>
              <input
                type="email"
                placeholder="ornek@email.com"
                value={formData.email}
                onChange={(e) => updateField("email", e.target.value)}
                style={inputStyle}
                {...inputFocusHandlers}
              />
              {errors.email && <p style={errorStyle}>{errors.email}</p>}
            </div>
            <div>
              <label style={labelStyle}>
                Telefon <span style={{ color: "#a78bfa" }}>*</span>
              </label>
              <input
                type="tel"
                placeholder="05XX XXX XX XX"
                value={formData.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                style={inputStyle}
                {...inputFocusHandlers}
              />
              {errors.phone && <p style={errorStyle}>{errors.phone}</p>}
            </div>
            <div>
              <label style={labelStyle}>
                Okul Numarası <span style={{ color: "#a78bfa" }}>*</span>
              </label>
              <input
                type="text"
                placeholder="Okul numaranız"
                value={formData.studentId}
                onChange={(e) => updateField("studentId", e.target.value)}
                style={inputStyle}
                {...inputFocusHandlers}
              />
              {errors.studentId && <p style={errorStyle}>{errors.studentId}</p>}
            </div>
            <div>
              <label style={labelStyle}>
                Bölüm / Sınıf <span style={{ color: "#a78bfa" }}>*</span>
              </label>
              <input
                type="text"
                placeholder="Bölüm ve sınıfınız"
                value={formData.department}
                onChange={(e) => updateField("department", e.target.value)}
                style={inputStyle}
                {...inputFocusHandlers}
              />
              {errors.department && <p style={errorStyle}>{errors.department}</p>}
            </div>
            <div className="sm:col-span-2">
              <label style={labelStyle}>Portfolyo / GitHub (opsiyonel)</label>
              <input
                type="url"
                placeholder="https://github.com/kullaniciadi"
                value={formData.portfolio}
                onChange={(e) => updateField("portfolio", e.target.value)}
                style={inputStyle}
                {...inputFocusHandlers}
              />
            </div>
          </div>
        )}

        {/* Step 2: Yetenekler & Rol */}
        {step === 1 && (
          <div className="grid gap-6">
            <div>
              <label style={labelStyle}>
                Uzmanlık Alanı <span style={{ color: "#a78bfa" }}>*</span>
              </label>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", marginBottom: "10px" }}>
                Birden fazla seçebilirsiniz
              </p>
              <div className="flex flex-wrap" style={{ gap: "10px" }}>
                {EXPERTISE_OPTIONS.map((opt) => {
                  const selected = formData.expertise.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleArrayField("expertise", opt)}
                      style={{
                        padding: "10px 20px",
                        borderRadius: "12px",
                        fontSize: "14px",
                        fontWeight: 500,
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        background: selected
                          ? "linear-gradient(135deg, #3b82f6, #7c3aed)"
                          : "rgba(255,255,255,0.06)",
                        border: selected
                          ? "1px solid rgba(124,58,237,0.5)"
                          : "1px solid rgba(255,255,255,0.1)",
                        color: selected ? "#fff" : "rgba(255,255,255,0.6)",
                        boxShadow: selected
                          ? "0 4px 16px rgba(124,58,237,0.25)"
                          : "none",
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {errors.expertise && <p style={errorStyle}>{errors.expertise}</p>}
            </div>

            <div>
              <label style={labelStyle}>
                Kullanılan Oyun Motorları <span style={{ color: "#a78bfa" }}>*</span>
              </label>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", marginBottom: "10px" }}>
                Birden fazla seçebilirsiniz
              </p>
              <div className="flex flex-wrap" style={{ gap: "10px" }}>
                {ENGINE_OPTIONS.map((opt) => {
                  const selected = formData.gameEngines.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleArrayField("gameEngines", opt)}
                      style={{
                        padding: "10px 20px",
                        borderRadius: "12px",
                        fontSize: "14px",
                        fontWeight: 500,
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        background: selected
                          ? "linear-gradient(135deg, #3b82f6, #7c3aed)"
                          : "rgba(255,255,255,0.06)",
                        border: selected
                          ? "1px solid rgba(124,58,237,0.5)"
                          : "1px solid rgba(255,255,255,0.1)",
                        color: selected ? "#fff" : "rgba(255,255,255,0.6)",
                        boxShadow: selected
                          ? "0 4px 16px rgba(124,58,237,0.25)"
                          : "none",
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {errors.gameEngines && <p style={errorStyle}>{errors.gameEngines}</p>}
            </div>

            <div>
              <label style={labelStyle}>
                Deneyim Seviyesi <span style={{ color: "#a78bfa" }}>*</span>
              </label>
              <div className="flex flex-wrap" style={{ gap: "10px" }}>
                {EXPERIENCE_LEVELS.map((lvl) => {
                  const selected = formData.experienceLevel === lvl.value;
                  return (
                    <button
                      key={lvl.value}
                      type="button"
                      onClick={() => updateField("experienceLevel", lvl.value)}
                      style={{
                        padding: "10px 24px",
                        borderRadius: "12px",
                        fontSize: "14px",
                        fontWeight: 500,
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        background: selected
                          ? "linear-gradient(135deg, #3b82f6, #7c3aed)"
                          : "rgba(255,255,255,0.06)",
                        border: selected
                          ? "1px solid rgba(124,58,237,0.5)"
                          : "1px solid rgba(255,255,255,0.1)",
                        color: selected ? "#fff" : "rgba(255,255,255,0.6)",
                        boxShadow: selected
                          ? "0 4px 16px rgba(124,58,237,0.25)"
                          : "none",
                      }}
                    >
                      {lvl.label}
                    </button>
                  );
                })}
              </div>
              {errors.experienceLevel && (
                <p style={errorStyle}>{errors.experienceLevel}</p>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Takım Durumu */}
        {step === 2 && (
          <div className="grid gap-6">
            <div>
              <label style={labelStyle}>
                Bir takımınız var mı? <span style={{ color: "#a78bfa" }}>*</span>
              </label>
              <div className="grid gap-3" style={{ marginTop: "8px" }}>
                {[
                  { value: "yes", label: "Evet, takımım var" },
                  { value: "no", label: "Hayır, bireysel katılıyorum" },
                ].map((opt) => {
                  const selected = formData.hasTeam === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        updateField("hasTeam", opt.value);
                        if (opt.value === "yes") updateField("wantsTeam", "");
                      }}
                      style={{
                        padding: "14px 20px",
                        borderRadius: "12px",
                        fontSize: "15px",
                        textAlign: "left",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        background: selected
                          ? "rgba(124,58,237,0.15)"
                          : "rgba(255,255,255,0.04)",
                        border: selected
                          ? "1px solid rgba(124,58,237,0.4)"
                          : "1px solid rgba(255,255,255,0.08)",
                        color: selected ? "#fff" : "rgba(255,255,255,0.6)",
                      }}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <span
                          style={{
                            width: "20px",
                            height: "20px",
                            borderRadius: "50%",
                            border: selected
                              ? "6px solid #7c3aed"
                              : "2px solid rgba(255,255,255,0.2)",
                            transition: "all 0.2s ease",
                            flexShrink: 0,
                          }}
                        />
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              {errors.hasTeam && <p style={errorStyle}>{errors.hasTeam}</p>}
            </div>

            {formData.hasTeam === "no" && (
              <div
                style={{
                  animation: "fadeIn 0.3s ease",
                }}
              >
                <label style={labelStyle}>
                  Bir takıma dahil olmak ister misiniz?{" "}
                  <span style={{ color: "#a78bfa" }}>*</span>
                </label>
                <div className="grid gap-3" style={{ marginTop: "8px" }}>
                  {[
                    { value: "yes", label: "Evet, bir takıma dahil olmak isterim" },
                    { value: "no", label: "Hayır, bireysel devam etmek istiyorum" },
                  ].map((opt) => {
                    const selected = formData.wantsTeam === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateField("wantsTeam", opt.value)}
                        style={{
                          padding: "14px 20px",
                          borderRadius: "12px",
                          fontSize: "15px",
                          textAlign: "left",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                          background: selected
                            ? "rgba(124,58,237,0.15)"
                            : "rgba(255,255,255,0.04)",
                          border: selected
                            ? "1px solid rgba(124,58,237,0.4)"
                            : "1px solid rgba(255,255,255,0.08)",
                          color: selected ? "#fff" : "rgba(255,255,255,0.6)",
                        }}
                      >
                        <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <span
                            style={{
                              width: "20px",
                              height: "20px",
                              borderRadius: "50%",
                              border: selected
                                ? "6px solid #7c3aed"
                                : "2px solid rgba(255,255,255,0.2)",
                              transition: "all 0.2s ease",
                              flexShrink: 0,
                            }}
                          />
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.wantsTeam && <p style={errorStyle}>{errors.wantsTeam}</p>}
              </div>
            )}

            <style>{`
              @keyframes fadeIn {
                from { opacity: 0; transform: translateY(-10px); }
                to { opacity: 1; transform: translateY(0); }
              }
            `}</style>
          </div>
        )}

        {/* Step 4: Lojistik & Beklentiler */}
        {step === 3 && (
          <div className="grid gap-6">
            <div>
              <label style={labelStyle}>
                48 saat boyunca tam katılım sağlayabilecek misiniz?{" "}
                <span style={{ color: "#a78bfa" }}>*</span>
              </label>
              <div className="grid gap-3" style={{ marginTop: "8px" }}>
                {[
                  { value: "yes", label: "Evet, tam katılım sağlayabilirim" },
                  { value: "partial", label: "Kısmen katılabilirim" },
                  { value: "unsure", label: "Henüz emin değilim" },
                ].map((opt) => {
                  const selected = formData.fullParticipation === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => updateField("fullParticipation", opt.value)}
                      style={{
                        padding: "14px 20px",
                        borderRadius: "12px",
                        fontSize: "15px",
                        textAlign: "left",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        background: selected
                          ? "rgba(124,58,237,0.15)"
                          : "rgba(255,255,255,0.04)",
                        border: selected
                          ? "1px solid rgba(124,58,237,0.4)"
                          : "1px solid rgba(255,255,255,0.08)",
                        color: selected ? "#fff" : "rgba(255,255,255,0.6)",
                      }}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <span
                          style={{
                            width: "20px",
                            height: "20px",
                            borderRadius: "50%",
                            border: selected
                              ? "6px solid #7c3aed"
                              : "2px solid rgba(255,255,255,0.2)",
                            transition: "all 0.2s ease",
                            flexShrink: 0,
                          }}
                        />
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              {errors.fullParticipation && (
                <p style={errorStyle}>{errors.fullParticipation}</p>
              )}
            </div>

            <div>
              <label style={labelStyle}>Diyet / Sağlık Durumu (opsiyonel)</label>
              <textarea
                placeholder="Belirtmek istediğiniz bir alerji, diyet veya sağlık durumu varsa yazın..."
                value={formData.dietaryNeeds}
                onChange={(e) => updateField("dietaryNeeds", e.target.value)}
                rows={2}
                style={{ ...inputStyle, resize: "vertical" as const }}
                {...inputFocusHandlers}
              />
            </div>

            <div>
              <label style={labelStyle}>
                Game Jam&apos;den Beklentileriniz{" "}
                <span style={{ color: "#a78bfa" }}>*</span>
              </label>
              <textarea
                placeholder="Bu etkinlikten neler bekliyorsunuz? Neler öğrenmek, deneyimlemek istiyorsunuz?"
                value={formData.expectations}
                onChange={(e) => updateField("expectations", e.target.value)}
                rows={4}
                style={{ ...inputStyle, resize: "vertical" as const }}
                {...inputFocusHandlers}
              />
              {errors.expectations && (
                <p style={errorStyle}>{errors.expectations}</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Submit error */}
      {errors.submit && (
        <div
          style={{
            marginTop: "16px",
            padding: "12px 16px",
            borderRadius: "12px",
            background: "rgba(248,113,113,0.1)",
            border: "1px solid rgba(248,113,113,0.2)",
            color: "#f87171",
            fontSize: "14px",
          }}
        >
          {errors.submit}
        </div>
      )}

      {/* Navigation buttons */}
      <div
        className="flex items-center justify-between"
        style={{ marginTop: "32px" }}
      >
        <button
          type="button"
          onClick={goPrev}
          className="btn-secondary font-semibold"
          style={{
            padding: "12px 28px",
            borderRadius: "12px",
            fontSize: "15px",
            cursor: step === 0 ? "not-allowed" : "pointer",
            opacity: step === 0 ? 0.3 : 1,
            color: "rgba(255,255,255,0.8)",
          }}
          disabled={step === 0}
        >
          Geri
        </button>

        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={goNext}
            className="btn-primary text-white font-semibold"
            style={{
              padding: "12px 28px",
              borderRadius: "12px",
              fontSize: "15px",
              cursor: "pointer",
            }}
          >
            Devam Et
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="btn-primary text-white font-semibold"
            style={{
              padding: "12px 32px",
              borderRadius: "12px",
              fontSize: "15px",
              cursor: submitting ? "not-allowed" : "pointer",
              opacity: submitting ? 0.7 : 1,
            }}
          >
            {submitting ? "Gönderiliyor..." : "Başvuruyu Gönder"}
          </button>
        )}
      </div>
    </div>
  );
}
