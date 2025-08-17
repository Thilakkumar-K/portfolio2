'use server';

import {
  generateInterviewQuestions,
  type GenerateInterviewQuestionsInput,
  type GenerateInterviewQuestionsOutput,
} from '@/ai/flows/generate-interview-questions';
import { z } from 'zod';

const formSchema = z.object({
  resumeData: z.string(),
  jobTitle: z.string(),
  company: z.string().optional(),
});

type ActionResult = {
  success: boolean;
  data?: GenerateInterviewQuestionsOutput;
  error?: string;
};

export async function generateQuestionsAction(
  input: GenerateInterviewQuestionsInput
): Promise<ActionResult> {
  const parsedInput = formSchema.safeParse(input);

  if (!parsedInput.success) {
    return { success: false, error: 'Invalid input data.' };
  }

  try {
    const output = await generateInterviewQuestions(parsedInput.data);
    return { success: true, data: output };
  } catch (error) {
    console.error('Error generating interview questions:', error);
    return {
      success: false,
      error: 'An unexpected error occurred while generating questions. Please try again later.',
    };
  }
}
