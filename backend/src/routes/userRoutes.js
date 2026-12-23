
const express = require("express");
const router = express.Router();

const { getAllUsers } = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

// Only admins can view all users
router.get("/", protect, authorize("admin"), getAllUsers);

module.exports = router;
