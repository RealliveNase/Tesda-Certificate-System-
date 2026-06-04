export type SkillPassportInput = {
  workerName: string;
  courseName: string;
  trainingCenter: string;
  completionDate: string;
  trainerSignatureHash: string;
  assessmentHash: string;
  skillLevel: "bronze" | "silver" | "gold";
};

export function buildSkillPassport(input: SkillPassportInput) {
  const ofwReady = input.skillLevel === "gold" || input.skillLevel === "silver";

  return {
    ...input,
    ofwReady,
    publicFields: ["workerName", "courseName", "trainingCenter", "completionDate", "skillLevel"],
    proofHashInput: `${input.workerName}|${input.courseName}|${input.trainingCenter}|${input.completionDate}|${input.trainerSignatureHash}|${input.assessmentHash}|${input.skillLevel}`,
    verificationBadges: [input.skillLevel, ofwReady ? "ofw-ready" : "local-review", "trainer-signed"],
  };
}
