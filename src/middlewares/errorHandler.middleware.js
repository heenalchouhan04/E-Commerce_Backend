const apiError = require("../utils/apiError");
const apiResponse = require("../utils/apiResponse");

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  res.status(statusCode).json(apiResponse(statusCode, null, message));
}

module.exports = errorHandler;