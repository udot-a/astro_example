import { z } from "astro/zod";

export const BooksSchema = z.object({
  title: z.string(),
  author: z.string(),
  rating: z.number(),
  summary: z.string(),
});

export type Book = z.infer<typeof BooksSchema>;
