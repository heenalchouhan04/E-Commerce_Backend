const apiError = require("../../utils/apiError");
const { BAD_REQUEST } = require("../../utils/httpStatus");
const { isValidObjectId } = require("mongoose");

const isValidName = (value) =>
  typeof value === "string" && value.trim().length >= 2;

const validateOptionalObjectId = (value, fieldName, errors) => {
  if (
    value !== undefined &&
    value !== null &&
    value !== "" &&
    value !== "null" &&
    value !== "undefined"
  ) {
    if (!isValidObjectId(value)) {
      errors.push(`${fieldName} must be a valid Mongo ObjectId.`);
    }
  }
};

const createCategoryValidator = (req, res, next) => {
  const { name, parent, position, isActive } = req.body || {};
  const errors = [];

  if (!isValidName(name)) {
    errors.push(
      "Category name is required and must be at least 2 characters long.",
    );
  }

  validateOptionalObjectId(parent, "parent", errors);

  if (
    position !== undefined &&
    (!Number.isFinite(Number(position)) || Number(position) < 0)
  ) {
    errors.push("position must be a non-negative number.");
  }

  if (isActive !== undefined && typeof isActive !== "boolean") {
    errors.push("isActive must be a boolean value.");
  }

  if (errors.length > 0) {
    return next(apiError(BAD_REQUEST, "Validation failed", errors));
  }

  next();
};

const updateCategoryValidator = (req, res, next) => {
  const { name, parent, position, isActive } = req.body || {};
  const errors = [];

  if (name !== undefined && !isValidName(name)) {
    errors.push("Category name must be at least 2 characters long.");
  }

  validateOptionalObjectId(parent, "parent", errors);

  if (
    position !== undefined &&
    (!Number.isFinite(Number(position)) || Number(position) < 0)
  ) {
    errors.push("position must be a non-negative number.");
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
  createCategoryValidator,
  updateCategoryValidator,
};
