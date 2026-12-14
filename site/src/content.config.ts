import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

export const collections = {
  playbook: defineCollection({
    loader: glob({ pattern: "*.md", base: "../playbook" }),
    schema: z.object({ title: z.string(), order: z.number(), summary: z.string(), figure: z.string().optional() }),
  }),
  inventory: defineCollection({ loader: glob({ pattern: "ai-skills.md", base: ".." }) }),
};
