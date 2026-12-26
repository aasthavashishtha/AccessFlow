
const express = require("express");
const router = express.Router();

const {
  provisionAccess,
  getMyAssignments
} = require("../controllers/provisioningController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.use(protect);

// Admin executes the approved provisioning operation
router.post(
  "/:id/provision",
  authorize("admin"),
  provisionAccess
);

// Employee views their own access
router.get(
  "/my",
  getMyAssignments
);

module.exports = router;
