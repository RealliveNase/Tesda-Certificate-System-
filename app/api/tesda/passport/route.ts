import { NextResponse } from "next/server";
import { buildSkillPassport } from "@/skills-passport/skill-passport";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const passport = buildSkillPassport({
    workerName: String(body.workerName || "Unnamed worker"),
    courseName: String(body.courseName || "TESDA Course"),
    trainingCenter: String(body.trainingCenter || "TESDA Training Center"),
    completionDate: String(body.completionDate || new Date().toISOString().slice(0, 10)),
    trainerSignatureHash: String(body.trainerSignatureHash || "trainer:pending"),
    assessmentHash: String(body.assessmentHash || "assessment:pending"),
    skillLevel: body.skillLevel === "gold" || body.skillLevel === "silver" ? body.skillLevel : "bronze",
  });

  return NextResponse.json({ status: "passport_ready", passport });
}
