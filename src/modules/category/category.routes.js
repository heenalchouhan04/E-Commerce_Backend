const express = require("express");
const CategoryController = require("./category.controller");
const { upload } = require("../../middlewares/upload.middleware");
const loadResource = require("../../middlewares/loadResource.middleware");
const CategoryModel = require("../../models/category.model");
const {
  createCategoryValidator,
  updateCategoryValidator,
} = require("./category.validator");
const categoryRouter = express.Router();

categoryRouter.get("/tree", CategoryController.getCategoriesTreeController);

categoryRouter.get("/", CategoryController.getAllCategoriesController);

categoryRouter.post(
  "/",
  upload.single("image"),
  createCategoryValidator,
  CategoryController.createCategoryController,
);

categoryRouter.patch(
  "/:id",
  loadResource(CategoryModel),
  upload.single("image"),
  updateCategoryValidator,
  CategoryController.updateCategoryController,
);

categoryRouter.delete(
  "/:id",
  loadResource(CategoryModel),
  CategoryController.deleteCategoryController,
);

module.exports = categoryRouter;
