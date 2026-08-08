import { z } from 'zod';

export const createQuestionSchema = z.object({
  title: z
    .string({ required_error: 'Question title is required' })
    .min(10, 'Title must be at least 10 characters')
    .max(300, 'Title cannot exceed 300 characters')
    .trim(),
  description: z
    .string({ required_error: 'Question description is required' })
    .min(20, 'Description must be at least 20 characters'),
  tags: z
    .array(z.string().trim().toLowerCase())
    .max(10, 'Cannot have more than 10 tags')
    .optional()
    .default([]),
});

export const createAnswerSchema = z.object({
  content: z
    .string({ required_error: 'Answer content is required' })
    .min(10, 'Answer must be at least 10 characters'),
});

export const voteSchema = z.object({
  value: z.enum([1, -1], {
    required_error: 'Vote value must be 1 or -1',
  }),
});
