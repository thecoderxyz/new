'use server';

import { z } from 'zod';
import { filterToxicPosts, FilterToxicPostsOutput } from '@/ai/flows/filter-toxic-posts';

const formSchema = z.object({
  content: z.string().min(1, 'Signal cannot be empty.').max(280, 'Signal must be 280 characters or less.'),
});

export async function postSignalAction(values: z.infer<typeof formSchema>): Promise<FilterToxicPostsOutput> {
  try {
    const filteredResult = await filterToxicPosts({ text: values.content });
    // In a real app, you would save `filteredResult.filteredText` to the database.
    console.log('Filtered Text:', filteredResult.filteredText);
    return filteredResult;
  } catch (error) {
    console.error('Error filtering post:', error);
    // Return original text if AI fails
    return { filteredText: values.content, toxicityDetected: false };
  }
}
