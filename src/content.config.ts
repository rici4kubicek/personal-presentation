/**
 * Content collections. A case study is a Markdown file in
 * src/content/case-studies/<locale>/, with the same file name in every locale.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const caseStudies = defineCollection({
  loader: glob({ base: './src/content/case-studies', pattern: '{en,cs}/*.md' }),
  schema: z.object({
    title: z.string(),
    /** One sentence: the lead on the page and the description for search engines. */
    description: z.string(),
    date: z.coerce.date(),
    /** The short version on the home page. */
    problem: z.string(),
    solution: z.string(),
    result: z.string(),
    /** Where to see the work, such as a pull request or a product page. */
    link: z.object({ label: z.string(), href: z.url(), icon: z.string().default('external-link') }).optional(),
    /** A draft shows in `npm run dev` only. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { caseStudies };
