const express = require('express');
const { authenticate, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/user.controller');

const router = express.Router();

router.use(authenticate);
router.get('/', authorize('ADMIN'), ctrl.list);
router.patch('/:id', authorize('ADMIN'), ctrl.update);
router.patch('/:id/password', ctrl.changePassword);
router.delete('/:id', authorize('ADMIN'), ctrl.remove);

module.exports = router;
