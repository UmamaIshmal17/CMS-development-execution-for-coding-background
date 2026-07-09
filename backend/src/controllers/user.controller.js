const bcrypt = require('bcryptjs');
const prisma = require('../config/db');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { publicUser } = require('./auth.controller');

// GET /api/users  (ADMIN only)
const list = asyncHandler(async (req, res) => {
  const users = await prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
  res.json({ items: users.map(publicUser) });
});

// PATCH /api/users/:id  (ADMIN only) - update role/active status
const update = asyncHandler(async (req, res) => {
  const { role, active, name } = req.body;
  const user = await prisma.user.update({
    where: { id: req.params.id },
    data: { ...(role && { role }), ...(active !== undefined && { active }), ...(name && { name }) },
  });
  res.json({ user: publicUser(user) });
});

// PATCH /api/users/:id/password  (self, or ADMIN)
const changePassword = asyncHandler(async (req, res) => {
  const { newPassword } = req.body;
  if (!newPassword || newPassword.length < 8) {
    throw new ApiError(422, 'newPassword must be at least 8 characters');
  }
  if (req.user.role !== 'ADMIN' && req.user.id !== req.params.id) {
    throw new ApiError(403, 'You can only change your own password');
  }
  const passwordHash = await bcrypt.hash(newPassword, 12);
  await prisma.user.update({ where: { id: req.params.id }, data: { passwordHash } });
  res.json({ message: 'Password updated' });
});

// DELETE /api/users/:id  (ADMIN only)
const remove = asyncHandler(async (req, res) => {
  if (req.user.id === req.params.id) throw new ApiError(400, "You can't delete your own account");
  await prisma.user.delete({ where: { id: req.params.id } });
  res.status(204).send();
});

module.exports = { list, update, changePassword, remove };
