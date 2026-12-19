import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const isoDateString = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d+)?Z)?$/, 'Expected ISO 8601 date string (YYYY-MM-DD)');

const contentStatus = z.enum(['draft', 'published', 'test', 'archived']);

const slugSchema = z
  .string()
  .min(1)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase alphanumeric with hyphens');

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    id: z.string().min(1),
    slug: slugSchema,
    title: z.string().min(1).max(160),
    description: z.string().min(1).max(320),
    category: z.string().min(1),
    language: z.string().min(2).default('en'),
    status: contentStatus,
    publishedAt: isoDateString.nullable().default(null),
    updatedAt: isoDateString.nullable().default(null),
    cover: z.string().nullable().default(null),
    author: z.string().nullable().default(null),
    canonical: z.url().nullable().default(null),
    indexable: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    sources: z.array(z.string()).default([]),
    relatedIds: z.array(z.string()).default([]),
    reviewedAt: isoDateString.nullable().default(null),
  }),
});

const productVariantSchema = z.object({
  id: z.string().min(1),
  color: z.string().min(1),
  control: z.string().min(1),
  sku: z.string().nullable().default(null),
  price: z.number().nonnegative().nullable().default(null),
  currency: z.string().length(3).nullable().default(null),
});

const productSpecSchema = z.object({
  label: z.string().min(1),
  value: z.string().nullable().default(null),
  unit: z.string().nullable().default(null),
  verified: z.boolean().default(false),
  note: z.string().nullable().default(null),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    id: z.string().min(1),
    slug: slugSchema,
    title: z.string().min(1).max(160),
    description: z.string().min(1).max(320),
    tagline: z.string().nullable().default(null),
    category: z.string().min(1).default('automotive-smart-film'),
    status: contentStatus,
    language: z.string().min(2).default('en'),
    indexable: z.boolean().default(false),
    publishedAt: isoDateString.nullable().default(null),
    updatedAt: isoDateString.nullable().default(null),
    canonical: z.url().nullable().default(null),
    images: z.array(z.string()).default([]),
    variants: z.array(productVariantSchema).default([]),
    specifications: z.array(productSpecSchema).default([]),
    applications: z.array(z.string()).default([]),
    evidence: z.array(z.string()).default([]),
  }),
});

export const collections = { blog, products };
