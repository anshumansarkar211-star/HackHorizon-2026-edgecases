const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/authMiddleware");
const { isVendor } = require("../middleware/roleMiddleware");

router.get("/vendor", verifyToken, isVendor, (req, res) => {
    res.json({ message: "Welcome, Vendor!" });
});

module.exports = router;