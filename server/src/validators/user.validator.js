import { z } from 'zod';

export const updateProfileSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name cannot exceed 50 characters')
    .trim()
    .optional(),
  bio: z
    .string()
    .max(300, 'Bio cannot exceed 300 characters')
    .optional(),
  location: z
    .string()
    .max(100, 'Location cannot exceed 100 characters')
    .optional(),
  skills: z
    .array(z.string().trim())
    .max(20, 'Cannot have more than 20 skills')
    .optional(),
  socialLinks: z
    .object({
      github: z.string().url('Invalid URL').or(z.literal('')).optional(),
      linkedin: z.string().url('Invalid URL').or(z.literal('')).optional(),
      portfolio: z.string().url('Invalid URL').or(z.literal('')).optional(),
      twitter: z.string().url('Invalid URL').or(z.literal('')).optional(),
    })
    .optional(),
});

export const createSnippetSchema = z.object({
  title: z
    .string({ required_error: 'Title is required' })
    .min(3, 'Title must be at least 3 characters')
    .max(200, 'Title cannot exceed 200 characters')
    .trim(),
  description: z
    .string()
    .max(1000, 'Description cannot exceed 1000 characters')
    .optional()
    .default(''),
  language: z.enum(
    ['javascript', 'typescript', 'python', 'java', 'dart', 'cpp', 'csharp', 'go', 'rust', 'ruby', 'php', 'swift', 'kotlin', 'html', 'css', 'sql', 'bash', 'other'],
    { required_error: 'Programming language is required' }
  ),
  code: z
    .string({ required_error: 'Code is required' })
    .min(1, 'Code content is required')
    .max(50000, 'Code cannot exceed 50000 characters'),
  tags: z
    .array(z.string().trim().toLowerCase())
    .max(10, 'Cannot have more than 10 tags')
    .optional()
    .default([]),
});
