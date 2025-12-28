'use server';

/**
 * @fileOverview Analyzes the skill gap between a user's current skills and the requirements of a target career path.
 *
 * - analyzeSkillGap - A function that analyzes the skill gap.
 * - SkillGapAnalysisInput - The input type for the analyzeSkillGap function.
 * - SkillGapAnalysisOutput - The return type for the analyzeSkillGap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillGapAnalysisInputSchema = z.object({
  userSkills: z
    .array(z.string())
    .describe('A list of the user\'s current skills.'),
  careerPathSkills:
     z.array(z.string())
    .describe('A list of skills required for the recommended career path.'),
  careerPathName: z.string().describe('The name of the recommended career path.'),
});
export type SkillGapAnalysisInput = z.infer<typeof SkillGapAnalysisInputSchema>;

const SkillGapAnalysisOutputSchema = z.object({
  missingSkills: z
    .array(z.string())
    .describe('A list of skills required for the career path that the user is missing.'),
  summary: z.string().describe('A summary of the skill gap analysis.'),
});
export type SkillGapAnalysisOutput = z.infer<typeof SkillGapAnalysisOutputSchema>;

export async function analyzeSkillGap(input: SkillGapAnalysisInput): Promise<SkillGapAnalysisOutput> {
  return skillGapAnalysisFlow(input);
}

const skillGapAnalysisPrompt = ai.definePrompt({
  name: 'skillGapAnalysisPrompt',
  input: {schema: SkillGapAnalysisInputSchema},
  output: {schema: SkillGapAnalysisOutputSchema},
  prompt: `You are a career advisor bot.

You will be provided a list of the user\'s current skills and a list of skills required for their intended career path, and output a list of skills that the user is missing.

Also provide a short summary of the analysis.

User Skills:
{{#each userSkills}}{{{this}}}\n{{/each}}

Career Path: {{careerPathName}}
Career Path Skills:
{{#each careerPathSkills}}{{{this}}}\n{{/each}}`,
});

const skillGapAnalysisFlow = ai.defineFlow(
  {
    name: 'skillGapAnalysisFlow',
    inputSchema: SkillGapAnalysisInputSchema,
    outputSchema: SkillGapAnalysisOutputSchema,
  },
  async input => {
    const {output} = await skillGapAnalysisPrompt(input);
    return output!;
  }
);
