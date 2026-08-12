const express = require("express");
const router = express.Router();
const product = require("../controllers/productController");
router.post("/", product.createProduct);
router.get("/", product.getAllProducts);
router.get("/:id", product.getProductById);
router.put("/:id", product.updateProduct);
router.delete("/:id", product.deleteProduct);
router.patch("/bread/price", product.updateBreadPrice);
router.delete("/eggs/delete", product.deleteEggs);

module.exports = router;
