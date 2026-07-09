const createContentController = require('../utils/contentControllerFactory');

const fields = ['title', 'excerpt', 'content', 'coverImageUrl', 'tags', 'status', 'publishedAt'];

module.exports = createContentController('blogPost', fields, 'title');
