import AppError from '../utils/AppError.js';

/**
 * Request validation middleware factory.
 * Validates request body, params, or query against a Zod schema.
 * 
 * @param {import('zod').ZodSchema} schema - Zod validation schema
 * @param {'body'|'params'|'query'} source - Request property to validate
 */
const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      const errors = result.error.errors.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
      }));

      const message = errors.map((e) => `${e.field}: ${e.message}`).join(', ');
      throw new AppError(message, 400);
    }

    // Replace with parsed/transformed data
    req[source] = result.data;
    next();
  };
};

export default validate;
