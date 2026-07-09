const createContentRoutes = require('./contentRouteFactory');
const ctrl = require('../controllers/blog.controller');

module.exports = createContentRoutes(ctrl);
