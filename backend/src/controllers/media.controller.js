const prisma = require('../config/db');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

// POST /api/media/upload
const uploadFile = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, 'No file uploaded');

  const publicUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

  const media = await prisma.media.create({
    data: {
      filename: req.file.filename,
      url: publicUrl,
      mimeType: req.file.mimetype,
      size: req.file.size,
    },
  });

  res.status(201).json({ media });
});

// GET /api/media
const list = asyncHandler(async (req, res) => {
  const items = await prisma.media.findMany({ orderBy: { createdAt: 'desc' } });
  res.json({ items });
});

module.exports = { uploadFile, list };
