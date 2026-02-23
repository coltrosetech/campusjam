"use client";

import { useEffect, useState, useMemo } from "react";
import * as XLSX from "xlsx";

interface Application {
  id: string;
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
  createdAt: string;
  status: string;
}

const EXPERIENCE_MAP: Record<string, string> = {
  beginner: "Başlangıç",
  intermediate: "Orta",
  advanced: "İleri",
};

const YESNO_MAP: Record<string, string> = {
  yes: "Evet",
  no: "Hayır",
  partial: "Kısmen",
  unsure: "Belirsiz",
};

export default function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"cards" | "table">("table");

  useEffect(() => {
    fetch("/api/applications")
      .then((res) => {
        if (!res.ok) throw new Error("Veri çekilemedi.");
        return res.json();
      })
      .then((data) => {
        const sorted = (data as Application[]).sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        setApplications(sorted);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    if (!search.trim()) return applications;
    const q = search.toLowerCase();
    return applications.filter(
      (a) =>
        a.fullName?.toLowerCase().includes(q) ||
        a.email?.toLowerCase().includes(q) ||
        a.studentId?.toLowerCase().includes(q) ||
        a.phone?.includes(q)
    );
  }, [applications, search]);

  const stats = useMemo(() => {
    const total = applications.length;
    const withTeam = applications.filter((a) => a.hasTeam === "yes").length;
    const solo = applications.filter((a) => a.hasTeam === "no").length;
    const wantsTeam = applications.filter(
      (a) => a.hasTeam === "no" && a.wantsTeam === "yes"
    ).length;
    return { total, withTeam, solo, wantsTeam };
  }, [applications]);

  const exportExcel = () => {
    const rows = applications.map((a) => ({
      "Ad Soyad": a.fullName,
      "E-posta": a.email,
      Telefon: a.phone,
      "Okul No": a.studentId,
      Bölüm: a.department,
      Portfolyo: a.portfolio || "-",
      Uzmanlık: Array.isArray(a.expertise) ? a.expertise.join(", ") : a.expertise,
      "Oyun Motorları": Array.isArray(a.gameEngines) ? a.gameEngines.join(", ") : a.gameEngines,
      "Deneyim Seviyesi": EXPERIENCE_MAP[a.experienceLevel] || a.experienceLevel,
      "Takımı Var": YESNO_MAP[a.hasTeam] || a.hasTeam,
      "Takıma Katılmak İstiyor": YESNO_MAP[a.wantsTeam] || a.wantsTeam || "-",
      "Tam Katılım": YESNO_MAP[a.fullParticipation] || a.fullParticipation,
      "Diyet/Sağlık": a.dietaryNeeds || "-",
      Beklentiler: a.expectations,
      "Başvuru Tarihi": new Date(a.createdAt).toLocaleString("tr-TR"),
      Durum: a.status,
    }));

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Başvurular");

    // Auto-size columns
    const colWidths = Object.keys(rows[0] || {}).map((key) => {
      const maxLen = Math.max(
        key.length,
        ...rows.map((r) => String(r[key as keyof typeof r] || "").length)
      );
      return { wch: Math.min(maxLen + 2, 50) };
    });
    ws["!cols"] = colWidths;

    XLSX.writeFile(wb, `CampusJam_Basvurular_${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  const cardStyle: React.CSSProperties = {
    padding: "20px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.08)",
  };

  const tdStyle: React.CSSProperties = {
    padding: "12px 16px",
    fontSize: "13px",
    color: "rgba(255,255,255,0.7)",
    borderBottom: "1px solid rgba(255,255,255,0.04)",
    verticalAlign: "middle",
  };

  const miniTagStyle: React.CSSProperties = {
    padding: "2px 7px",
    borderRadius: "6px",
    fontSize: "11px",
    fontWeight: 500,
    background: "rgba(255,255,255,0.06)",
    color: "rgba(255,255,255,0.55)",
    border: "1px solid rgba(255,255,255,0.08)",
    whiteSpace: "nowrap",
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 16px 12px 42px",
    fontSize: "15px",
    color: "#fff",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px",
    outline: "none",
    transition: "all 0.3s ease",
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center" style={{ minHeight: "60vh" }}>
        <div
          style={{
            width: "40px",
            height: "40px",
            border: "3px solid rgba(255,255,255,0.1)",
            borderTopColor: "#7c3aed",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
          }}
        />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center" style={{ padding: "60px 20px" }}>
        <p style={{ color: "#f87171", fontSize: "16px" }}>{error}</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between"
        style={{ gap: "16px", marginBottom: "32px" }}
      >
        <div>
          <h1
            className="font-bold"
            style={{
              fontSize: "28px",
              background: "linear-gradient(135deg, #60a5fa, #a78bfa, #e879f9)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Başvuru Yönetimi
          </h1>
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)", marginTop: "4px" }}>
            Campus Jam Admin Paneli
          </p>
        </div>
        <div className="flex items-center" style={{ gap: "12px" }}>
          <button
            onClick={exportExcel}
            disabled={applications.length === 0}
            className="btn-primary text-white font-semibold"
            style={{
              padding: "10px 20px",
              borderRadius: "12px",
              fontSize: "14px",
              cursor: applications.length === 0 ? "not-allowed" : "pointer",
              opacity: applications.length === 0 ? 0.5 : 1,
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Excel İndir
          </button>
          <button
            onClick={onLogout}
            className="btn-secondary font-semibold"
            style={{
              padding: "10px 20px",
              borderRadius: "12px",
              fontSize: "14px",
              color: "rgba(255,255,255,0.7)",
              cursor: "pointer",
            }}
          >
            Çıkış
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div
        className="grid grid-cols-2 md:grid-cols-4"
        style={{ gap: "16px", marginBottom: "28px" }}
      >
        {[
          { label: "Toplam Başvuru", value: stats.total, color: "#60a5fa" },
          { label: "Takımlı", value: stats.withTeam, color: "#4ade80" },
          { label: "Bireysel", value: stats.solo, color: "#f59e0b" },
          { label: "Takım Arıyor", value: stats.wantsTeam, color: "#a78bfa" },
        ].map((s) => (
          <div key={s.label} style={cardStyle}>
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", marginBottom: "6px" }}>
              {s.label}
            </p>
            <p className="font-bold" style={{ fontSize: "32px", color: s.color }}>
              {s.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{ position: "relative", marginBottom: "24px" }}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }}
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          placeholder="Ad, e-posta, okul no veya telefon ile ara..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={inputStyle}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "rgba(139,92,246,0.5)";
            e.currentTarget.style.boxShadow = "0 0 20px rgba(139,92,246,0.15)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
            e.currentTarget.style.boxShadow = "none";
          }}
        />
      </div>

      {/* View toggle + Results count */}
      <div
        className="flex items-center justify-between"
        style={{ marginBottom: "16px" }}
      >
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.3)" }}>
          {filtered.length} başvuru gösteriliyor
          {search && ` ("${search}" araması)`}
        </p>
        <div
          className="flex"
          style={{
            borderRadius: "10px",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {([
            { mode: "table" as const, label: "Tablo", icon: (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="3" y1="15" x2="21" y2="15" /><line x1="9" y1="3" x2="9" y2="21" /><line x1="15" y1="3" x2="15" y2="21" />
              </svg>
            )},
            { mode: "cards" as const, label: "Kart", icon: (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="7" rx="2" /><rect x="2" y="14" width="20" height="7" rx="2" />
              </svg>
            )},
          ]).map((v) => (
            <button
              key={v.mode}
              onClick={() => setViewMode(v.mode)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "7px 14px",
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
                border: "none",
                transition: "all 0.2s ease",
                background: viewMode === v.mode ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.03)",
                color: viewMode === v.mode ? "#a78bfa" : "rgba(255,255,255,0.35)",
              }}
            >
              {v.icon}
              {v.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {filtered.length === 0 ? (
        <div
          className="text-center"
          style={{
            padding: "48px 20px",
            borderRadius: "16px",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "15px" }}>
            {search ? "Aramayla eşleşen başvuru bulunamadı." : "Henüz başvuru yok."}
          </p>
        </div>
      ) : viewMode === "table" ? (
        /* ── TABLE VIEW ── */
        <div
          style={{
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,0.08)",
            overflow: "hidden",
          }}
        >
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "1100px" }}>
              <thead>
                <tr style={{ background: "rgba(255,255,255,0.04)" }}>
                  {["Ad Soyad", "E-posta", "Telefon", "Okul No", "Bölüm", "Uzmanlık", "Motorlar", "Deneyim", "Takım", "Katılım", "Tarih"].map((h) => (
                    <th
                      key={h}
                      style={{
                        padding: "12px 16px",
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "rgba(255,255,255,0.45)",
                        textAlign: "left",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        borderBottom: "1px solid rgba(255,255,255,0.06)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((app, i) => (
                  <tr
                    key={app.id}
                    style={{
                      background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)",
                      transition: "background 0.15s ease",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(124,58,237,0.06)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)"; }}
                  >
                    <td style={tdStyle}>
                      <div className="flex items-center" style={{ gap: "10px" }}>
                        <div
                          style={{
                            width: "30px",
                            height: "30px",
                            borderRadius: "8px",
                            background: "linear-gradient(135deg, #3b82f6, #7c3aed)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "13px",
                            fontWeight: 700,
                            color: "#fff",
                            flexShrink: 0,
                          }}
                        >
                          {app.fullName?.charAt(0)?.toUpperCase() || "?"}
                        </div>
                        <span className="font-medium" style={{ color: "#fff", whiteSpace: "nowrap" }}>
                          {app.fullName}
                        </span>
                      </div>
                    </td>
                    <td style={tdStyle}>
                      <span style={{ color: "#60a5fa" }}>{app.email}</span>
                    </td>
                    <td style={{ ...tdStyle, whiteSpace: "nowrap" }}>{app.phone}</td>
                    <td style={tdStyle}>{app.studentId}</td>
                    <td style={tdStyle}>{app.department}</td>
                    <td style={tdStyle}>
                      <div className="flex flex-wrap" style={{ gap: "4px" }}>
                        {(Array.isArray(app.expertise) ? app.expertise : []).map((e) => (
                          <span key={e} style={miniTagStyle}>{e}</span>
                        ))}
                      </div>
                    </td>
                    <td style={tdStyle}>
                      <div className="flex flex-wrap" style={{ gap: "4px" }}>
                        {(Array.isArray(app.gameEngines) ? app.gameEngines : []).map((e) => (
                          <span key={e} style={miniTagStyle}>{e}</span>
                        ))}
                      </div>
                    </td>
                    <td style={tdStyle}>
                      <span style={{
                        padding: "3px 8px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: 500,
                        background: "rgba(167,139,250,0.12)",
                        color: "#a78bfa",
                        border: "1px solid rgba(167,139,250,0.2)",
                        whiteSpace: "nowrap",
                      }}>
                        {EXPERIENCE_MAP[app.experienceLevel] || app.experienceLevel}
                      </span>
                    </td>
                    <td style={tdStyle}>
                      <span style={{
                        padding: "3px 8px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: 500,
                        whiteSpace: "nowrap",
                        background: app.hasTeam === "yes" ? "rgba(74,222,128,0.12)" : "rgba(245,158,11,0.12)",
                        color: app.hasTeam === "yes" ? "#4ade80" : "#f59e0b",
                        border: `1px solid ${app.hasTeam === "yes" ? "rgba(74,222,128,0.2)" : "rgba(245,158,11,0.2)"}`,
                      }}>
                        {app.hasTeam === "yes" ? "Takımlı" : "Bireysel"}
                      </span>
                    </td>
                    <td style={tdStyle}>
                      <span style={{
                        padding: "3px 8px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: 500,
                        whiteSpace: "nowrap",
                        background: app.fullParticipation === "yes" ? "rgba(74,222,128,0.12)" : "rgba(255,255,255,0.06)",
                        color: app.fullParticipation === "yes" ? "#4ade80" : "rgba(255,255,255,0.5)",
                        border: `1px solid ${app.fullParticipation === "yes" ? "rgba(74,222,128,0.2)" : "rgba(255,255,255,0.08)"}`,
                      }}>
                        {YESNO_MAP[app.fullParticipation] || app.fullParticipation}
                      </span>
                    </td>
                    <td style={{ ...tdStyle, whiteSpace: "nowrap", color: "rgba(255,255,255,0.4)" }}>
                      {new Date(app.createdAt).toLocaleDateString("tr-TR")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* ── CARDS VIEW ── */
        <div className="grid gap-3">
          {filtered.map((app) => {
            const isExpanded = expandedId === app.id;
            return (
              <div
                key={app.id}
                style={{
                  borderRadius: "16px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  overflow: "hidden",
                  transition: "all 0.2s ease",
                }}
              >
                {/* Row summary - always visible */}
                <button
                  onClick={() => setExpandedId(isExpanded ? null : app.id)}
                  style={{
                    width: "100%",
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    cursor: "pointer",
                    background: "transparent",
                    border: "none",
                    textAlign: "left",
                  }}
                >
                  <div className="flex items-center" style={{ gap: "16px", flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "12px",
                        background: "linear-gradient(135deg, #3b82f6, #7c3aed)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "#fff",
                        flexShrink: 0,
                      }}
                    >
                      {app.fullName?.charAt(0)?.toUpperCase() || "?"}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <p
                        className="font-semibold"
                        style={{
                          fontSize: "15px",
                          color: "#fff",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {app.fullName}
                      </p>
                      <p
                        style={{
                          fontSize: "13px",
                          color: "rgba(255,255,255,0.4)",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {app.email} &middot; {app.studentId}
                      </p>
                    </div>
                  </div>

                  <div className="hidden sm:flex items-center" style={{ gap: "8px", flexShrink: 0 }}>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: "8px",
                        fontSize: "12px",
                        fontWeight: 500,
                        background:
                          app.hasTeam === "yes"
                            ? "rgba(74,222,128,0.12)"
                            : "rgba(245,158,11,0.12)",
                        color: app.hasTeam === "yes" ? "#4ade80" : "#f59e0b",
                        border: `1px solid ${app.hasTeam === "yes" ? "rgba(74,222,128,0.2)" : "rgba(245,158,11,0.2)"}`,
                      }}
                    >
                      {app.hasTeam === "yes" ? "Takımlı" : "Bireysel"}
                    </span>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: "8px",
                        fontSize: "12px",
                        fontWeight: 500,
                        background: "rgba(167,139,250,0.12)",
                        color: "#a78bfa",
                        border: "1px solid rgba(167,139,250,0.2)",
                      }}
                    >
                      {EXPERIENCE_MAP[app.experienceLevel] || app.experienceLevel}
                    </span>
                  </div>

                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      marginLeft: "12px",
                      flexShrink: 0,
                      transition: "transform 0.2s ease",
                      transform: isExpanded ? "rotate(180deg)" : "rotate(0)",
                    }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {isExpanded && (
                  <div
                    style={{
                      padding: "0 20px 20px",
                      borderTop: "1px solid rgba(255,255,255,0.06)",
                      animation: "adminFadeIn 0.2s ease",
                    }}
                  >
                    <div
                      className="grid sm:grid-cols-2 lg:grid-cols-3"
                      style={{ gap: "16px", paddingTop: "16px" }}
                    >
                      <DetailItem label="Telefon" value={app.phone} />
                      <DetailItem label="Okul No" value={app.studentId} />
                      <DetailItem label="Bölüm" value={app.department} />
                      <DetailItem
                        label="Portfolyo"
                        value={app.portfolio || "-"}
                        isLink={!!app.portfolio}
                      />
                      <DetailItem
                        label="Uzmanlık Alanları"
                        value={Array.isArray(app.expertise) ? app.expertise.join(", ") : app.expertise}
                      />
                      <DetailItem
                        label="Oyun Motorları"
                        value={Array.isArray(app.gameEngines) ? app.gameEngines.join(", ") : app.gameEngines}
                      />
                      <DetailItem
                        label="Deneyim"
                        value={EXPERIENCE_MAP[app.experienceLevel] || app.experienceLevel}
                      />
                      <DetailItem
                        label="Takım Durumu"
                        value={YESNO_MAP[app.hasTeam] || app.hasTeam}
                      />
                      {app.hasTeam === "no" && (
                        <DetailItem
                          label="Takıma Dahil Olmak İstiyor"
                          value={YESNO_MAP[app.wantsTeam] || app.wantsTeam || "-"}
                        />
                      )}
                      <DetailItem
                        label="Tam Katılım"
                        value={YESNO_MAP[app.fullParticipation] || app.fullParticipation}
                      />
                      <DetailItem
                        label="Diyet / Sağlık"
                        value={app.dietaryNeeds || "-"}
                      />
                      <DetailItem
                        label="Başvuru Tarihi"
                        value={new Date(app.createdAt).toLocaleString("tr-TR")}
                      />
                    </div>
                    <div style={{ marginTop: "16px" }}>
                      <DetailItem label="Beklentiler" value={app.expectations} full />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <style>{`
        @keyframes adminFadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

function DetailItem({
  label,
  value,
  isLink,
  full,
}: {
  label: string;
  value: string;
  isLink?: boolean;
  full?: boolean;
}) {
  return (
    <div style={full ? {} : undefined}>
      <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)", marginBottom: "4px" }}>
        {label}
      </p>
      {isLink ? (
        <a
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: "14px", color: "#60a5fa", wordBreak: "break-all" }}
        >
          {value}
        </a>
      ) : (
        <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.8)", lineHeight: 1.5, wordBreak: "break-word" }}>
          {value}
        </p>
      )}
    </div>
  );
}
