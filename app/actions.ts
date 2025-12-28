"use server";

import {
  analyzeSkillGap as analyzeSkillGapFlow,
  type SkillGapAnalysisInput,
  type SkillGapAnalysisOutput,
} from "@/ai/flows/skill-gap-analysis";

export async function performSkillGapAnalysis(
  input: SkillGapAnalysisInput
): Promise<SkillGapAnalysisOutput> {
  // Simulate network delay for a better UX feel
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  try {
    const result = await analyzeSkillGapFlow(input);
    return result;
  } catch (error) {
    console.error("Error in skill gap analysis:", error);
    throw new Error(
      "Failed to perform skill gap analysis. The AI model may be busy. Please try again."
    );
  }
}
