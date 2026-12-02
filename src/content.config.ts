import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/case-studies' }),
  schema: z.object({
    slug: z.string(),
    section: z.enum(['research', 'projects']),
    sectionLabel: z.string(),
    title: z.string(),
    subtitle: z.string(),
    category: z.string(),
    status: z.string(),
    summary: z.string(),
    seoTitle: z.string(),
    seoDescription: z.string(),
    tags: z.array(z.string()),
    repoUrl: z.string().url(),
    upstreamUrl: z.string().url().optional(),
    upstreamLabel: z.string().optional(),
    liveDemoUrl: z.string().url().optional(),
    atAGlance: z.object({
      domain: z.string(),
      projectType: z.string(),
      datasetOrEnv: z.string(),
      coreMethods: z.string(),
      evaluationScope: z.string(),
      myContribution: z.string(),
      collaboratorsOrSupervisor: z.string().optional(),
    }),
    toc: z.array(
      z.object({
        id: z.string(),
        label: z.string(),
      })
    ),
    prevCaseStudy: z
      .object({
        title: z.string(),
        href: z.string(),
        category: z.string(),
      })
      .optional(),
    nextCaseStudy: z
      .object({
        title: z.string(),
        href: z.string(),
        category: z.string(),
      })
      .optional(),
  }),
});

export const collections = { caseStudies };
