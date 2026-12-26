
const express = require("express");
const router = express.Router();

const {
  getAdminDashboard,
  getManagerDashboard,
  getEmployeeDashboard
} = require("../controllers/dashboardController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.use(protect);

// Admin analytics
router.get(
  "/admin",
  authorize("admin"),
  getAdminDashboard
);

// Manager analytics
router.get(
  "/manager",
  authorize("manager"),
  getManagerDashboard
);

// Personal dashboard for any authenticated role
router.get(
  "/employee",
  authorize("employee", "manager", "admin"),
  getEmployeeDashboard
);

module.exports = router;
