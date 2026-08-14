const express = require("express");
const router = express.Router();
const db = require("../config/db");
// Q14, Q15, Q16: Store Manager Operations or Admin setup routes
router.get("/manager-dashboard", (req, res) => {
  res.status(200).json({ message: "Welcome to Store Manager Dashboard" });
});
router.post("/manage-store", (req, res) => {
  res
    .status(200)
    .json({ message: "Store manager action executed successfully" });
});

module.exports = router;
