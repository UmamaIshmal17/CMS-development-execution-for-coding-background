const ApiError = require('../utils/ApiError');

// Central error handler - keep this as the last app.use()
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({ error: err.message, details: err.details });
  }

  // Prisma unique constraint violation
  if (err.code === 'P2002') {
    return res.status(409).json({ error: `Duplicate value for field(s): ${err.meta?.target}` });
  }

  // Prisma "record not found"
  if (err.code === 'P2025') {
    return res.status(404).json({ error: 'Record not found' });
  }

  console.error(err);
  return res.status(500).json({ error: 'Internal server error' });
};

module.exports = errorHandler;
