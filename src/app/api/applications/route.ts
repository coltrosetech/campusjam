import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      fullName,
      email,
      phone,
      studentId,
      department,
      portfolio,
      expertise,
      gameEngines,
      experienceLevel,
      hasTeam,
      wantsTeam,
      fullParticipation,
      dietaryNeeds,
      expectations,
    } = body;

    if (
      !fullName ||
      !email ||
      !phone ||
      !studentId ||
      !department ||
      !expertise?.length ||
      !gameEngines?.length ||
      !experienceLevel ||
      !hasTeam ||
      !fullParticipation ||
      !expectations
    ) {
      return NextResponse.json(
        { error: "Zorunlu alanlar eksik." },
        { status: 400 }
      );
    }

    const applicationRef = adminDb.ref("applications").push();

    await applicationRef.set({
      fullName,
      email,
      phone,
      studentId,
      department,
      portfolio: portfolio || "",
      expertise,
      gameEngines,
      experienceLevel,
      hasTeam,
      wantsTeam: wantsTeam || "",
      fullParticipation,
      dietaryNeeds: dietaryNeeds || "",
      expectations,
      createdAt: new Date().toISOString(),
      status: "pending",
    });

    return NextResponse.json(
      { success: true, id: applicationRef.key },
      { status: 201 }
    );
  } catch (error) {
    console.error("Application error:", error);
    return NextResponse.json(
      { error: "Başvuru kaydedilirken bir hata oluştu." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const snapshot = await adminDb.ref("applications").once("value");
    const data = snapshot.val();

    if (!data) {
      return NextResponse.json([]);
    }

    const applications = Object.entries(data).map(([id, value]) => ({
      id,
      ...(value as Record<string, unknown>),
    }));

    return NextResponse.json(applications);
  } catch (error) {
    console.error("Fetch error:", error);
    return NextResponse.json(
      { error: "Başvurular alınırken bir hata oluştu." },
      { status: 500 }
    );
  }
}
