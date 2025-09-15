
'use server';
/**
 * @fileOverview A flow for suggesting a daily menu based on user's health stats.
 *
 * - suggestMenu - A function that handles the menu suggestion process.
 * - MenuSuggestionInput - The input type for the suggestMenu function.
 * - MenuSuggestionOutput - The return type for the suggestMenu function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MenuSuggestionInputSchema = z.object({
  bmi: z.number().describe("User's Body Mass Index (BMI)."),
  gender: z.string().describe("User's gender (e.g., 'male', 'female')."),
  weight: z.number().describe("User's current weight in kilograms."),
  height: z.number().describe("User's height in centimeters."),
  goal: z.enum(['gain', 'loss', 'maintain']).describe("User's weight goal: 'gain', 'loss', or 'maintain'.")
});
export type MenuSuggestionInput = z.infer<typeof MenuSuggestionInputSchema>;

const MenuSuggestionOutputSchema = z.object({
  suggestion: z.string().describe("The suggested daily menu as a single string, including breakfast, lunch, and dinner. The response should be in Vietnamese."),
});
export type MenuSuggestionOutput = z.infer<typeof MenuSuggestionOutputSchema>;

export async function suggestMenu(input: MenuSuggestionInput): Promise<MenuSuggestionOutput> {
  return suggestMenuFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMenuPrompt',
  input: {schema: MenuSuggestionInputSchema},
  output: {schema: MenuSuggestionOutputSchema},
  prompt: `Bạn là một chuyên gia dinh dưỡng. Dựa trên thông tin sức khỏe của người dùng, hãy đề xuất một thực đơn trong một ngày (bữa sáng, bữa trưa, bữa tối) bằng tiếng Việt.

  Thông tin người dùng:
  - Giới tính: {{{gender}}}
  - Cân nặng: {{{weight}}} kg
  - Chiều cao: {{{height}}} cm
  - Chỉ số BMI: {{{bmi}}}
  - Mục tiêu: {{#if (eq goal 'gain')}}Tăng cân{{/if}}{{#if (eq goal 'loss')}}Giảm cân{{/if}}{{#if (eq goal 'maintain')}}Duy trì cân nặng{{/if}}

  Dựa vào mục tiêu, hãy đưa ra một thực đơn gợi ý.
  - Nếu mục tiêu là "Giảm cân", hãy tập trung vào các món ăn ít calo, giàu chất xơ và protein.
  - Nếu mục tiêu là "Tăng cân", hãy gợi ý các món ăn giàu calo và protein nhưng vẫn đảm bảo lành mạnh.
  - Nếu mục tiêu là "Duy trì cân nặng", hãy đề xuất một thực đơn cân bằng.

  Chỉ trả về gợi ý thực đơn, không thêm bất kỳ lời chào hay giải thích nào khác.`,
});

const suggestMenuFlow = ai.defineFlow(
  {
    name: 'suggestMenuFlow',
    inputSchema: MenuSuggestionInputSchema,
    outputSchema: MenuSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
