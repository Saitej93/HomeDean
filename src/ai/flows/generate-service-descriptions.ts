
'use server';
/**
 * @fileOverview A GenAI tool for administrators to quickly create concise and compelling marketing blurbs for new or existing services.
 *
 * - generateServiceDescription - A function that handles the generation of service descriptions.
 * - GenerateServiceDescriptionInput - The input type for the generateServiceDescription function.
 * - GenerateServiceDescriptionOutput - The return type for the generateServiceDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateServiceDescriptionInputSchema = z.object({
  serviceName: z.string().describe('The name of the service (e.g., AC Service, Deep Cleaning).'),
  keyFeatures: z
    .array(z.string())
    .describe('A list of key features or benefits of the service.')
    .optional(),
  targetAudience: z
    .array(z.string())
    .describe('The primary target audience for this service (e.g., Urban households, working professionals).')
    .optional(),
});
export type GenerateServiceDescriptionInput = z.infer<typeof GenerateServiceDescriptionInputSchema>;

const GenerateServiceDescriptionOutputSchema = z.object({
  description: z
    .string()
    .describe('A concise and compelling marketing blurb for the service, maintaining a premium and trustworthy brand tone.'),
});
export type GenerateServiceDescriptionOutput = z.infer<typeof GenerateServiceDescriptionOutputSchema>;

export async function generateServiceDescription(
  input: GenerateServiceDescriptionInput
): Promise<GenerateServiceDescriptionOutput> {
  return generateServiceDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateServiceDescriptionPrompt',
  input: {schema: GenerateServiceDescriptionInputSchema},
  output: {schema: GenerateServiceDescriptionOutputSchema},
  prompt: `You are an expert marketing copywriter for 'HomeDean', a premium home services marketplace.
Your goal is to create a concise and compelling marketing blurb for a service, maintaining a luxurious, trustworthy, and comfortable brand tone.
The description should highlight key benefits and appeal to urban households, working professionals, and families.

Service Name: {{{serviceName}}}

{{#if keyFeatures}}
Key Features/Benefits:
{{#each keyFeatures}}
- {{{this}}}
{{/each}}
{{/if}}

{{#if targetAudience}}
Target Audience:
{{#each targetAudience}}
- {{{this}}}
{{/each}}
{{/if}}

Generate a marketing description, focusing on the premium quality and reliability of HomeDean's services.`,
});

const generateServiceDescriptionFlow = ai.defineFlow(
  {
    name: 'generateServiceDescriptionFlow',
    inputSchema: GenerateServiceDescriptionInputSchema,
    outputSchema: GenerateServiceDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
