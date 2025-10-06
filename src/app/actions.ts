'use server';

import { z } from 'zod';
import { suggestAlternativeRouting } from '@/ai/flows/suggest-alternative-routing';
import { initialGrid, stationNames } from '@/lib/grid-data';

const FormSchema = z.object({
  gridConditions: z.string().min(10, {
    message: 'Please describe the grid conditions in more detail (at least 10 characters).',
  }),
});

const AlternativeRoutingOutputSchema = z.object({
  suggestedRouting: z.string(),
  reasoning: z.string(),
  estimatedCostSavings: z.string(),
});


export type FormState = {
  message: string;
  data?: z.infer<typeof AlternativeRoutingOutputSchema>;
  errors?: {
    gridConditions?: string[];
  };
};

export async function getAlternativeRouting(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = FormSchema.safeParse({
    gridConditions: formData.get('gridConditions'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Validation failed. Please check your input.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const currentRoutingDescription = `The current grid connects ${stationNames.length} stations. The connections and costs are represented by an adjacency matrix. Station names are: ${stationNames.join(', ')}. The cost matrix is: ${JSON.stringify(initialGrid)}. A cost of Infinity means no direct path.`;

  try {
    const result = await suggestAlternativeRouting({
      gridConditions: validatedFields.data.gridConditions,
      currentRouting: currentRoutingDescription,
    });

    const parsedResult = AlternativeRoutingOutputSchema.safeParse(result);

    if (!parsedResult.success) {
        return { message: 'AI returned an invalid response format.' };
    }

    return {
      message: 'Successfully generated suggestion.',
      data: parsedResult.data,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An error occurred while communicating with the AI. Please try again later.',
    };
  }
}
