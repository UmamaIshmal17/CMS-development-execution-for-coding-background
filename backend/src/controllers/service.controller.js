const createContentController = require('../utils/contentControllerFactory');

const fields = ['title', 'summary', 'content', 'iconUrl', 'coverImageUrl', 'order', 'status'];

module.exports = createContentController('service', fields, 'title');
