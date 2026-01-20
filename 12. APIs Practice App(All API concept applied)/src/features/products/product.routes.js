import express from "express";
import { ProductController } from "./product.controller.js";

const ProductRouter = express.Router();

ProductRouter.get("/", ProductController.getAll);
ProductRouter.post("/add", ProductController.create);
ProductRouter.get("/:id", ProductController.getById);
ProductRouter.put("/:id", ProductController.update);
ProductRouter.delete("/:id" , ProductController.delete);

export default ProductRouter;
