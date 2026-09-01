const apiError = require("../../utils/apiError");
const { BAD_REQUEST } = require("../../utils/httpStatus");
const { isValidObjectId } = require("mongoose");

const isValidText = (value, min = 2) =>
  typeof value === "string" && value.trim().length >= min;

const isValidPositiveNumber = (value) =>
  value !== undefined &&
  value !== null &&
  !Number.isNaN(Number(value)) &&
  Number(value) > 0;

const createProductValidator = (req, res, next) => {
  const {
    title,
    description,
    price,
    mrp,
    category,
    subCategory,
    brand,
    seller,
    stockQty,
    isActive,
  } = req.body || {};
  const errors = [];

  if (!isValidText(title, 2)) {
    errors.push(
      "Product title is required and must be at least 2 characters long.",
    );
  }

  if (description !== undefined && typeof description !== "string") {
    errors.push("Description must be a string.");
  }

  if (!isValidPositiveNumber(price)) {
    errors.push("Price must be a positive number.");
  }

  if (!isValidPositiveNumber(mrp)) {
    errors.push("MRP must be a positive number.");
  }

  if (price !== undefined && mrp !== undefined && Number(price) > Number(mrp)) {
    errors.push("Price cannot exceed MRP.");
  }

  if (!category || !isValidObjectId(category)) {
    errors.push("A valid category id is required.");
  }

  if (
    subCategory !== undefined &&
    subCategory !== null &&
    !isValidObjectId(subCategory)
  ) {
    errors.push("subCategory must be a valid Mongo ObjectId.");
  }

  if (brand !== undefined && brand !== null && !isValidObjectId(brand)) {
    errors.push("brand must be a valid Mongo ObjectId.");
  }

  if (!seller || !isValidObjectId(seller)) {
    errors.push("A valid seller id is required.");
  }

  if (
    stockQty !== undefined &&
    (!Number.isFinite(Number(stockQty)) || Number(stockQty) < 0)
  ) {
    errors.push("stockQty must be a non-negative number.");
  }

  if (isActive !== undefined && typeof isActive !== "boolean") {
    errors.push("isActive must be a boolean value.");
  }

  if (errors.length > 0) {
    return next(apiError(BAD_REQUEST, "Validation failed", errors));
  }

  next();
};

const updateProductValidator = (req, res, next) => {
  const {
    title,
    description,
    price,
    mrp,
    category,
    subCategory,
    brand,
    seller,
    stockQty,
    isActive,
  } = req.body || {};
  const errors = [];

  if (title !== undefined && !isValidText(title, 2)) {
    errors.push("Title must be at least 2 characters long.");
  }

  if (description !== undefined && typeof description !== "string") {
    errors.push("Description must be a string.");
  }

  if (price !== undefined && !isValidPositiveNumber(price)) {
    errors.push("Price must be a positive number.");
  }

  if (mrp !== undefined && !isValidPositiveNumber(mrp)) {
    errors.push("MRP must be a positive number.");
  }

  if (price !== undefined && mrp !== undefined && Number(price) > Number(mrp)) {
    errors.push("Price cannot exceed MRP.");
  }

  if (category !== undefined && (!category || !isValidObjectId(category))) {
    errors.push("category must be a valid Mongo ObjectId.");
  }

  if (
    subCategory !== undefined &&
    subCategory !== null &&
    !isValidObjectId(subCategory)
  ) {
    errors.push("subCategory must be a valid Mongo ObjectId.");
  }

  if (brand !== undefined && brand !== null && !isValidObjectId(brand)) {
    errors.push("brand must be a valid Mongo ObjectId.");
  }

  if (seller !== undefined && (!seller || !isValidObjectId(seller))) {
    errors.push("seller must be a valid Mongo ObjectId.");
  }

  if (
    stockQty !== undefined &&
    (!Number.isFinite(Number(stockQty)) || Number(stockQty) < 0)
  ) {
    errors.push("stockQty must be a non-negative number.");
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
  createProductValidator,
  updateProductValidator,
};
