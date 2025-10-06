'use server';

/**
 * @fileOverview AI-powered alternative routing suggestion for power grid optimization.
 *
 * This file exports:
 * - `suggestAlternativeRouting`: A function to suggest alternative power routing based on current grid conditions.
 * - `AlternativeRoutingInput`: The input type for the `suggestAlternativeRouting` function.
 * - `AlternativeRoutingOutput`: The output type for the `suggestAlternativeRouting` function.
 */
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';

export const ai = genkit({
  plugins: [
    googleAI({
      // Supported models: gemini-2.5-flash
      model: 'gemini-2.5-flash',
    }),
  ],
});


const AlternativeRoutingInputSchema = z.object({
  gridConditions: z
    .string()
    .describe(
      'Detailed description of current power grid conditions, including load, capacity, and any anomalies.'
    ),
  currentRouting: z
    .string()
    .describe('Description of the current power routing configuration.'),
});
export type AlternativeRoutingInput = z.infer<typeof AlternativeRoutingInputSchema>;

const AlternativeRoutingOutputSchema = z.object({
  suggestedRouting: z
    .string()
    .describe('AI-suggested alternative power routing configuration.'),
  reasoning: z
    .string()
    .describe(
      'Explanation of why the suggested routing is more optimal, considering cost, efficiency, and stability.'
    ),
  estimatedCostSavings: z
    .string()
    .describe('The estimated cost savings of the suggested routing.'),
});
export type AlternativeRoutingOutput = z.infer<typeof AlternativeRoutingOutputSchema>;

export async function suggestAlternativeRouting(
  input: AlternativeRoutingInput
): Promise<AlternativeRoutingOutput> {
  return suggestAlternativeRoutingFlow(input);
}

const suggestAlternativeRoutingPrompt = ai.definePrompt({
  name: 'suggestAlternativeRoutingPrompt',
  input: {schema: AlternativeRoutingInputSchema},
  output: {schema: AlternativeRoutingOutputSchema},
  prompt: `You are an AI assistant specialized in optimizing power grid efficiency.

  Given the current grid conditions and current power routing, suggest an alternative routing configuration that optimizes power flow.
  Explain your reasoning for the suggested routing and estimate the cost savings.

Current Grid Conditions: {{{gridConditions}}}
Current Routing: {{{currentRouting}}}

Output your suggestion in a structured format, including the suggested routing, reasoning, and estimated cost savings.
`,
});

const suggestAlternativeRoutingFlow = ai.defineFlow(
  {
    name: 'suggestAlternativeRoutingFlow',
    inputSchema: AlternativeRoutingInputSchema,
    outputSchema: AlternativeRoutingOutputSchema,
  },
  async input => {
    const {output} = await suggestAlternativeRoutingPrompt(input);
    return output!;
  }
);
