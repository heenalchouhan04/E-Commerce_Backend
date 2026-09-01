const apiError = require("../../utils/apiError");
const { BAD_REQUEST } = require("../../utils/httpStatus");
const { SIGNUP_ROLES } = require("../../constants/roles");

const isValidEmail = (value) =>
  typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const hasMinLength = (value, min) =>
  typeof value === "string" && value.trim().length >= min;

const sendValidationError = (next, message, errors = []) => {
  return next(apiError(BAD_REQUEST, message, errors));
};

const registerValidator = (req, res, next) => {
  const { name, email, password, role } = req.body || {};
  const errors = [];

  if (!hasMinLength(name, 2)) {
    errors.push("Name must be at least 2 characters long.");
  }
  if (!isValidEmail(email)) {
    errors.push("A valid email is required.");
  }
  if (!hasMinLength(password, 6)) {
    errors.push("Password must be at least 6 characters long.");
  }
  if (role !== undefined && !SIGNUP_ROLES.includes(role)) {
    errors.push("Role must be either user or seller.");
  }
  if (errors.length > 0) {
    return sendValidationError(next, "Validation failed", errors);
  }
  next();
};

const loginValidator = (req, res, next) => {
  const { email, password } = req.body || {};
  const errors = [];

  if (!isValidEmail(email)) {
    errors.push("A valid email is required.");
  }

  if (!hasMinLength(password, 6)) {
    errors.push("Password must be at least 6 characters long.");
  }

  if (errors.length > 0) {
    return sendValidationError(next, "Validation failed", errors);
  }
  next();
};

const changePasswordValidator = (req, res, next) => {
  const { oldPassword, newPassword } = req.body || {};
  const errors = [];

  if (!hasMinLength(oldPassword, 6)) {
    errors.push("Old password must be at least 6 characters long.");
  }

  if (!hasMinLength(newPassword, 6)) {
    errors.push("New password must be at least 6 characters long.");
  }

  if (oldPassword && newPassword && oldPassword === newPassword) {
    errors.push("New password must be different from the old password.");
  }

  if (errors.length > 0) {
    return sendValidationError(next, "Validation failed", errors);
  }
  next();
};

module.exports = {
  registerValidator,
  loginValidator,
  changePasswordValidator,
};
