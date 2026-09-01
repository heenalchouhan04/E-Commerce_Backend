const express = require("express");
const userController = require("./user.controller");
const validattionMiddleware = require("../../middlewares/authenticate.middleware");
const { upload } = require("../../middlewares/upload.middleware");
const verifyImageType = require("../../middlewares/verifyImage");
const {
  profileUpdateValidator,
  createAddressValidator,
  updateAddressValidator,
} = require("./user.validator");
const UserRouter = express.Router();

// User apis
UserRouter.use(validattionMiddleware);

UserRouter.get("/me", userController.getOwnProfileController);

UserRouter.patch(
  "/me",
  upload.single("profilePhoto"),
  profileUpdateValidator,
  userController.updateOwnProfileController,
);

UserRouter.get("/me/addresses", userController.getAllAddressesController);

UserRouter.post(
  "/me/addresses",
  createAddressValidator,
  userController.createAddressController,
);

UserRouter.patch(
  "/me/addresses/:addrId",
  updateAddressValidator,
  userController.updateAddressController,
);

UserRouter.delete(
  "/me/addresses/:addrId",
  userController.deleteAddressController,
);

//  Admin apis
UserRouter.patch("/:id/status", userController.updateUserStatusController);

UserRouter.delete("/:id", userController.deleteUserController);

UserRouter.get("/", userController.getAllusersController);

module.exports = UserRouter;
