'use server';

/**
 * @fileOverview A flow to generate personalized interview questions based on resume data.
 *
 * - generateInterviewQuestions - A function that generates interview questions.
 * - GenerateInterviewQuestionsInput - The input type for the generateInterviewQuestions function.
 * - GenerateInterviewQuestionsOutput - The return type for the generateInterviewQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInterviewQuestionsInputSchema = z.object({
  resumeData: z.string().describe('The resume data to generate questions from.'),
  jobTitle: z.string().describe('The job title to generate interview questions for.'),
  company: z.string().optional().describe('The company the interview is for, if applicable.'),
});
export type GenerateInterviewQuestionsInput = z.infer<typeof GenerateInterviewQuestionsInputSchema>;

const GenerateInterviewQuestionsOutputSchema = z.object({
  questions: z.array(z.string()).describe('The generated interview questions.'),
});
export type GenerateInterviewQuestionsOutput = z.infer<typeof GenerateInterviewQuestionsOutputSchema>;

export async function generateInterviewQuestions(input: GenerateInterviewQuestionsInput): Promise<GenerateInterviewQuestionsOutput> {
  return generateInterviewQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInterviewQuestionsPrompt',
  input: {schema: GenerateInterviewQuestionsInputSchema},
  output: {schema: GenerateInterviewQuestionsOutputSchema},
  prompt: `You are an expert interview question generator.

  You will generate interview questions based on the provided resume data, tailoring them for the specified job title and company, if provided.

  Resume Data: {{{resumeData}}}
  Job Title: {{{jobTitle}}}
  Company: {{#if company}}{{{company}}}{{else}}N/A{{/if}}

  Generate a list of questions that would be appropriate for the candidate.
  The generated questions should test the knowledge of the candidate, and also test whether the candidate is a good fit for the company and role.

  Format your response as a JSON array of strings, each string being an interview question.
  `,
});

const generateInterviewQuestionsFlow = ai.defineFlow(
  {
    name: 'generateInterviewQuestionsFlow',
    inputSchema: GenerateInterviewQuestionsInputSchema,
    outputSchema: GenerateInterviewQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
