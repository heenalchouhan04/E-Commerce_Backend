const apiError = require("../../utils/apiError");
const { BAD_REQUEST } = require("../../utils/httpStatus");
const { isValidObjectId } = require("mongoose");

const isValidText = (value, min = 2) =>
  typeof value === "string" && value.trim().length >= min;
const isValidPhone = (value) => /^\d{10}$/.test(String(value || ""));

const profileUpdateValidator = (req, res, next) => {
  const { name, phone, shopName } = req.body || {};
  const errors = [];

  if (name !== undefined && !isValidText(name, 2)) {
    errors.push("Name must be at least 2 characters long.");
  }

  if (phone !== undefined && !isValidPhone(phone)) {
    errors.push("Phone number must be a 10-digit number.");
  }

  if (shopName !== undefined && !isValidText(shopName, 2)) {
    errors.push("Shop name must be at least 2 characters long.");
  }

  if (errors.length > 0) {
    return next(apiError(BAD_REQUEST, "Validation failed", errors));
  }
  next();
};

const createAddressValidator = (req, res, next) => {
  const { label, street, city, state, pincode, isDefault } = req.body || {};
  const errors = [];

  if (!isValidText(label, 2)) {
    errors.push("Address label is required.");
  }

  if (!isValidText(street, 2)) {
    errors.push("Street is required.");
  }

  if (!isValidText(city, 2)) {
    errors.push("City is required.");
  }

  if (!isValidText(state, 2)) {
    errors.push("State is required.");
  }

  if (!/^\d{6}$/.test(String(pincode || ""))) {
    errors.push("Pincode must be a 6-digit number.");
  }

  if (isDefault !== undefined && typeof isDefault !== "boolean") {
    errors.push("isDefault must be a boolean value.");
  }

  if (errors.length > 0) {
    return next(apiError(BAD_REQUEST, "Validation failed", errors));
  }
  next();
};

const updateAddressValidator = (req, res, next) => {
  const { label, street, city, state, pincode, isDefault } = req.body || {};
  const errors = [];

  if (label !== undefined && !isValidText(label, 2)) {
    errors.push("Address label must be at least 2 characters long.");
  }

  if (street !== undefined && !isValidText(street, 2)) {
    errors.push("Street must be at least 2 characters long.");
  }

  if (city !== undefined && !isValidText(city, 2)) {
    errors.push("City must be at least 2 characters long.");
  }

  if (state !== undefined && !isValidText(state, 2)) {
    errors.push("State must be at least 2 characters long.");
  }

  if (pincode !== undefined && !/^\d{6}$/.test(String(pincode))) {
    errors.push("Pincode must be a 6-digit number.");
  }

  if (isDefault !== undefined && typeof isDefault !== "boolean") {
    errors.push("isDefault must be a boolean value.");
  }

  if (req.params && req.params.addrId && !isValidObjectId(req.params.addrId)) {
    errors.push("Address id must be a valid Mongo ObjectId.");
  }

  if (errors.length > 0) {
    return next(apiError(BAD_REQUEST, "Validation failed", errors));
  }
  next();
};

module.exports = {
  profileUpdateValidator,
  createAddressValidator,
  updateAddressValidator,
};
