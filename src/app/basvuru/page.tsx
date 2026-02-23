import ThreeBackground from "@/components/ThreeBackground";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import ApplicationForm from "@/components/ApplicationForm";

export const metadata = {
  title: "Başvuru | Campus Jam",
  description: "Campus Jam 48 saatlik Game Jam etkinliğine başvuru formu.",
};

export default function BasvuruPage() {
  return (
    <>
      <ThreeBackground />
      <Navbar />
      <main
        className="relative flex items-start justify-center pb-24 md:pb-0"
        style={{ minHeight: "100vh", padding: "120px 24px 60px" }}
      >
        {/* Glow effects */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "10%",
            left: "15%",
            width: "400px",
            height: "400px",
            background: "rgba(59, 130, 246, 0.12)",
            borderRadius: "50%",
            filter: "blur(120px)",
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            bottom: "10%",
            right: "15%",
            width: "400px",
            height: "400px",
            background: "rgba(139, 92, 246, 0.12)",
            borderRadius: "50%",
            filter: "blur(120px)",
          }}
        />

        <div style={{ width: "100%", maxWidth: "680px" }}>
          {/* Header */}
          <div className="text-center" style={{ marginBottom: "40px" }}>
            <h1
              className="font-bold text-glow"
              style={{
                fontSize: "clamp(2rem, 5vw, 3rem)",
                marginBottom: "12px",
                background: "linear-gradient(135deg, #60a5fa, #a78bfa, #e879f9)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Başvuru Formu
            </h1>
            <p
              style={{
                fontSize: "16px",
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.6,
              }}
            >
              Campus Jam&apos;e katılmak için aşağıdaki formu doldurun.
            </p>
          </div>

          {/* Form card */}
          <div
            className="glass-strong"
            style={{
              padding: "40px 32px",
              borderRadius: "24px",
            }}
          >
            <ApplicationForm />
          </div>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
