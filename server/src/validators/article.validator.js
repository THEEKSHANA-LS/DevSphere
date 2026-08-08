import { z } from 'zod';

export const createArticleSchema = z.object({
  title: z
    .string({ required_error: 'Title is required' })
    .min(5, 'Title must be at least 5 characters')
    .max(200, 'Title cannot exceed 200 characters')
    .trim(),
  description: z
    .string({ required_error: 'Description is required' })
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description cannot exceed 500 characters')
    .trim(),
  content: z
    .string({ required_error: 'Content is required' })
    .min(50, 'Content must be at least 50 characters'),
  category: z.enum(
    ['frontend', 'backend', 'fullstack', 'mobile', 'devops', 'ai-ml', 'database', 'security', 'career', 'other'],
    { required_error: 'Category is required' }
  ),
  tags: z
    .array(z.string().trim().toLowerCase())
    .max(10, 'Cannot have more than 10 tags')
    .optional()
    .default([]),
  status: z.enum(['draft', 'published']).optional().default('draft'),
});

export const updateArticleSchema = createArticleSchema.partial();
