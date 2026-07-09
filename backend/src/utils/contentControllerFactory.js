const prisma = require('../config/db');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const uniqueSlug = require('../utils/slugify');

/**
 * Builds a standard CRUD controller for a Prisma content model (BlogPost, Service, Career).
 * @param {string} modelKey - prisma client key, e.g. 'blogPost'
 * @param {string[]} allowedFields - request body fields that may be written
 * @param {string} titleField - field used to derive the slug (default 'title')
 */
function createContentController(modelKey, allowedFields, titleField = 'title') {
  const model = prisma[modelKey];

  const pickFields = (body) =>
    allowedFields.reduce((acc, key) => {
      if (body[key] !== undefined) acc[key] = body[key];
      return acc;
    }, {});

  // GET /?status=&search=&page=&pageSize=
  const list = asyncHandler(async (req, res) => {
    const { status, search, page = 1, pageSize = 20 } = req.query;
    const take = Math.min(Number(pageSize) || 20, 100);
    const skip = (Math.max(Number(page) || 1, 1) - 1) * take;

    const where = {
      ...(status ? { status } : {}),
      ...(search
        ? { OR: [{ title: { contains: search, mode: 'insensitive' } }] }
        : {}),
    };

    const [items, total] = await Promise.all([
      model.findMany({
        where,
        include: { author: { select: { id: true, name: true, email: true } } },
        orderBy: { createdAt: 'desc' },
        take,
        skip,
      }),
      model.count({ where }),
    ]);

    res.json({ items, total, page: Number(page), pageSize: take });
  });

  // GET /:id
  const getOne = asyncHandler(async (req, res) => {
    const item = await model.findUnique({
      where: { id: req.params.id },
      include: { author: { select: { id: true, name: true, email: true } } },
    });
    if (!item) throw new ApiError(404, 'Not found');
    res.json({ item });
  });

  // GET /public/:slug  - only published items, no auth required
  const getPublicBySlug = asyncHandler(async (req, res) => {
    const item = await model.findFirst({
      where: { slug: req.params.slug, status: 'PUBLISHED' },
      include: { author: { select: { id: true, name: true } } },
    });
    if (!item) throw new ApiError(404, 'Not found');
    res.json({ item });
  });

  // GET /public  - published list, no auth required
  const listPublic = asyncHandler(async (req, res) => {
    const { page = 1, pageSize = 20 } = req.query;
    const take = Math.min(Number(pageSize) || 20, 100);
    const skip = (Math.max(Number(page) || 1, 1) - 1) * take;

    const [items, total] = await Promise.all([
      model.findMany({
        where: { status: 'PUBLISHED' },
        orderBy: { createdAt: 'desc' },
        take,
        skip,
      }),
      model.count({ where: { status: 'PUBLISHED' } }),
    ]);
    res.json({ items, total, page: Number(page), pageSize: take });
  });

  // POST /
  const create = asyncHandler(async (req, res) => {
    const data = pickFields(req.body);
    if (!data[titleField]) throw new ApiError(422, `${titleField} is required`);

    data.slug = await uniqueSlug(data[titleField], modelKey);
    data.authorId = req.user.id;

    const item = await model.create({ data });
    res.status(201).json({ item });
  });

  // PATCH /:id
  const update = asyncHandler(async (req, res) => {
    const existing = await model.findUnique({ where: { id: req.params.id } });
    if (!existing) throw new ApiError(404, 'Not found');

    const data = pickFields(req.body);

    if (data[titleField] && data[titleField] !== existing[titleField]) {
      data.slug = await uniqueSlug(data[titleField], modelKey, existing.id);
    }

    const item = await model.update({ where: { id: req.params.id }, data });
    res.json({ item });
  });

  // DELETE /:id
  const remove = asyncHandler(async (req, res) => {
    const existing = await model.findUnique({ where: { id: req.params.id } });
    if (!existing) throw new ApiError(404, 'Not found');
    await model.delete({ where: { id: req.params.id } });
    res.status(204).send();
  });

  return { list, getOne, create, update, remove, getPublicBySlug, listPublic };
}

module.exports = createContentController;
