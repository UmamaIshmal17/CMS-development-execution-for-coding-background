const createContentRoutes = require('./contentRouteFactory');
const ctrl = require('../controllers/career.controller');

module.exports = createContentRoutes(ctrl);
