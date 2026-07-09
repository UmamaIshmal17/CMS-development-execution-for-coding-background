const { validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');

// Runs after express-validator checks; throws a 422 with details if any failed
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ApiError(422, 'Validation failed', errors.array()));
  }
  next();
};

module.exports = validate;
