const createContentRoutes = require('./contentRouteFactory');
const ctrl = require('../controllers/service.controller');

module.exports = createContentRoutes(ctrl);
