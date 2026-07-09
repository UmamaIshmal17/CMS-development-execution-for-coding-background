const express = require('express');
const { authenticate, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');
const ctrl = require('../controllers/media.controller');

const router = express.Router();

router.use(authenticate);
router.get('/', ctrl.list);
router.post('/upload', authorize('ADMIN', 'EDITOR', 'AUTHOR'), upload.single('file'), ctrl.uploadFile);

module.exports = router;
