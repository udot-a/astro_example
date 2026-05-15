import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { BooksSchema } from "./types/book";

const books = defineCollection({
  loader: glob({ base: "src/content/books", pattern: "*.md" }),
  schema: BooksSchema,
});

export const collections = {
  books,
};
