const slugify = require('slugify');
const prisma = require('../config/db');

/**
 * Generates a unique slug for a given model by appending -2, -3, etc. if needed.
 * @param {string} text - source text (usually the title)
 * @param {'blogPost'|'service'|'career'} model - prisma model key
 * @param {string} [excludeId] - id to exclude when checking uniqueness (for updates)
 */
async function uniqueSlug(text, model, excludeId) {
  const base = slugify(text, { lower: true, strict: true });
  let slug = base;
  let counter = 2;

  // eslint-disable-next-line no-constant-condition
  while (true) {
    const existing = await prisma[model].findUnique({ where: { slug } });
    if (!existing || existing.id === excludeId) return slug;
    slug = `${base}-${counter}`;
    counter += 1;
  }
}

module.exports = uniqueSlug;
