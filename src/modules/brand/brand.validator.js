const apiError = require("../../utils/apiError");
const { BAD_REQUEST } = require("../../utils/httpStatus");

const isValidName = (value) =>
  typeof value === "string" && value.trim().length >= 2;

const createBrandValidator = (req, res, next) => {
  const { name, isActive } = req.body || {};
  const errors = [];

  if (!isValidName(name)) {
    errors.push(
      "Brand name is required and must be at least 2 characters long.",
    );
  }

  if (isActive !== undefined && typeof isActive !== "boolean") {
    errors.push("isActive must be a boolean value.");
  }

  if (errors.length > 0) {
    return next(apiError(BAD_REQUEST, "Validation failed", errors));
  }

  next();
};

const updateBrandValidator = (req, res, next) => {
  const { name, isActive } = req.body || {};
  const errors = [];

  if (name !== undefined && !isValidName(name)) {
    errors.push("Brand name must be at least 2 characters long.");
  }

  if (isActive !== undefined && typeof isActive !== "boolean") {
    errors.push("isActive must be a boolean value.");
  }

  if (errors.length > 0) {
    return next(apiError(BAD_REQUEST, "Validation failed", errors));
  }

  next();
};

module.exports = {
  createBrandValidator,
  updateBrandValidator,
};
