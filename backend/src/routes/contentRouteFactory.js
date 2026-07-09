const express = require('express');
const { authenticate, authorize } = require('../middleware/auth');

/**
 * @param {object} ctrl - controller from createContentController
 * @param {string[]} writeRoles - roles allowed to create/update/delete
 */
function createContentRoutes(ctrl, writeRoles = ['ADMIN', 'EDITOR', 'AUTHOR']) {
  const router = express.Router();

  // Public, unauthenticated endpoints (consumed by the Next.js frontend)
  router.get('/public', ctrl.listPublic);
  router.get('/public/:slug', ctrl.getPublicBySlug);

  // Admin-authenticated endpoints
  router.use(authenticate);
  router.get('/', ctrl.list);
  router.get('/:id', ctrl.getOne);
  router.post('/', authorize(...writeRoles), ctrl.create);
  router.patch('/:id', authorize(...writeRoles), ctrl.update);
  router.delete('/:id', authorize('ADMIN', 'EDITOR'), ctrl.remove);

  return router;
}

module.exports = createContentRoutes;
