import { Router } from "express";
import { allProducts, filterProducts, getProductById } from "../data/products";
import { ListProductsQueryParams } from "@workspace/api-zod";

const router = Router();

router.get("/", (req, res) => {
  const parseResult = ListProductsQueryParams.safeParse(req.query);
  const params = parseResult.success ? parseResult.data : {};
  const products = filterProducts({
    variation: params.variation,
    type: params.type,
  });
  res.json(products);
});

router.get("/:id", (req, res) => {
  const product = getProductById(req.params.id);
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.json(product);
});

export default router;
