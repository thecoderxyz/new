'use server';

/**
 * @fileOverview This file defines a Genkit flow for filtering toxic language from text inputs.
 *
 * The flow uses a prompt to identify toxic phrases and removes them from the input text.
 * It exports the FilterToxicPostsInput and FilterToxicPostsOutput types, as well as the filterToxicPosts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FilterToxicPostsInputSchema = z.object({
  text: z.string().describe('The text to filter for toxic language.'),
});

export type FilterToxicPostsInput = z.infer<typeof FilterToxicPostsInputSchema>;

const FilterToxicPostsOutputSchema = z.object({
  filteredText: z.string().describe('The text with toxic language removed.'),
  toxicityDetected: z.boolean().describe('Whether toxic language was detected.'),
});

export type FilterToxicPostsOutput = z.infer<typeof FilterToxicPostsOutputSchema>;

export async function filterToxicPosts(input: FilterToxicPostsInput): Promise<FilterToxicPostsOutput> {
  return filterToxicPostsFlow(input);
}

const detectToxicity = ai.defineTool({
  name: 'detectToxicity',
  description: 'Detects and removes toxic phrases from a given text.',
  inputSchema: z.object({
    text: z.string().describe('The text to analyze for toxicity.'),
  }),
  outputSchema: z.object({
    isToxic: z.boolean().describe('Whether the text contains toxic language.'),
    filteredText: z.string().describe('The text with toxic language removed, if any.'),
  }),
},
async (input) => {
    // Placeholder implementation - replace with actual toxicity detection logic
    const toxicPhrases = ["bad word", "toxic phrase", "offensive language"];
    let isToxic = false;
    let filteredText = input.text;
    for (const phrase of toxicPhrases) {
      if (input.text.toLowerCase().includes(phrase)) {
        isToxic = true;
        filteredText = filteredText.replace(new RegExp(phrase, 'gi'), ""); // Remove phrase (case-insensitive)
      }
    }

    return {
      isToxic: isToxic,
      filteredText: filteredText,
    };
  }
);


const filterToxicPostsPrompt = ai.definePrompt({
  name: 'filterToxicPostsPrompt',
  input: {schema: FilterToxicPostsInputSchema},
  output: {schema: FilterToxicPostsOutputSchema},
  tools: [detectToxicity],
  prompt: `You are a content moderation tool that removes toxicity from user-generated text.  
  If the user's text contains toxic language, use the detectToxicity tool to filter it.  
  Return the filtered text and indicate whether toxicity was detected.

  Text: {{{text}}}`,
});

const filterToxicPostsFlow = ai.defineFlow(
  {
    name: 'filterToxicPostsFlow',
    inputSchema: FilterToxicPostsInputSchema,
    outputSchema: FilterToxicPostsOutputSchema,
  },
  async input => {
    const {text} = input;
    const {output} = await filterToxicPostsPrompt({text});

    const toxicityResult = await detectToxicity({
      text: text,
    });

    return {
      filteredText: toxicityResult.filteredText,
      toxicityDetected: toxicityResult.isToxic,
    };
  }
);
