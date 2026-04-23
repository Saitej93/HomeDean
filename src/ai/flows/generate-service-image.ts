'use server';
/**
 * @fileOverview A GenAI tool for administrators to generate high-end, ultra-realistic 3D advertisement renders for home services.
 *
 * - generateServiceImage - A function that handles the generation of premium service visuals.
 * - GenerateServiceImageInput - The input type for the generateServiceImage function.
 * - GenerateServiceImageOutput - The return type for the generateServiceImage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateServiceImageInputSchema = z.object({
  prompt: z.string().describe('The detailed visual prompt for the image generation model.'),
});
export type GenerateServiceImageInput = z.infer<typeof GenerateServiceImageInputSchema>;

const GenerateServiceImageOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated advertisement image.'),
});
export type GenerateServiceImageOutput = z.infer<typeof GenerateServiceImageOutputSchema>;

export async function generateServiceImage(
  input: GenerateServiceImageInput
): Promise<GenerateServiceImageOutput> {
  return generateServiceImageFlow(input);
}

const generateServiceImageFlow = ai.defineFlow(
  {
    name: 'generateServiceImageFlow',
    inputSchema: GenerateServiceImageInputSchema,
    outputSchema: GenerateServiceImageOutputSchema,
  },
  async input => {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: input.prompt,
    });

    if (!media) {
      throw new Error('Failed to generate image');
    }

    return {
      imageUrl: media.url,
    };
  }
);
