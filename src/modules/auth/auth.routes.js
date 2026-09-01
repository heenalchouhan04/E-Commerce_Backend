const express = require("express");
const authRouter = express.Router();
const AuthController = require("./auth.controller");
const validationMiddleware = require("../../middlewares/authenticate.middleware");
const { registerValidator, loginValidator, changePasswordValidator } = require("./auth.validator");

authRouter.post( "/register", registerValidator, AuthController.registerController);

authRouter.post("/login", loginValidator, AuthController.loginController);

authRouter.post("/refresh", AuthController.refreshController);

authRouter.post("/logout", validationMiddleware, AuthController.logoutController);

authRouter.post("/changePassword", validationMiddleware, changePasswordValidator, AuthController.changePasswordController);

module.exports = authRouter;