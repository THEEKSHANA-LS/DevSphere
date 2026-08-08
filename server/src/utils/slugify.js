import slugifyLib from 'slugify';

/**
 * Generates a URL-safe slug from a string.
 * Appends a random suffix to ensure uniqueness.
 */
const createSlug = (text) => {
  const baseSlug = slugifyLib(text, {
    lower: true,
    strict: true,
    trim: true,
  });

  // Append random 6-char suffix for uniqueness
  const uniqueSuffix = Math.random().toString(36).substring(2, 8);
  return `${baseSlug}-${uniqueSuffix}`;
};

export default createSlug;
