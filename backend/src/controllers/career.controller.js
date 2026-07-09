const createContentController = require('../utils/contentControllerFactory');

const fields = [
  'title',
  'department',
  'location',
  'employmentType',
  'description',
  'requirements',
  'status',
  'closingDate',
];

module.exports = createContentController('career', fields, 'title');
