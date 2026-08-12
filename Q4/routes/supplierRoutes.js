const express = require("express");
const router = express.Router();
const supplier = require("../controllers/supplierController");
router.post("/", supplier.createSupplier);
router.get("/", supplier.getAllSuppliers);
router.put("/:id", supplier.updateSupplier);
router.delete("/:id", supplier.deleteSupplier);
module.exports = router;
