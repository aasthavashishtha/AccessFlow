
const express = require("express");
const router = express.Router();

const {
  createEntitlement,
  getEntitlements
} = require("../controllers/entitlementController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.use(protect);

// Only admins can create entitlements
router.post("/", authorize("admin"), createEntitlement);

// Authenticated users can view entitlements
router.get("/application/:applicationId", getEntitlements);

module.exports = router;
