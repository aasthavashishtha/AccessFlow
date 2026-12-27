
const express = require("express");
const router = express.Router();

const {
  createApplication,
  getApplications,
  updateApplication
} = require("../controllers/applicationController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

// All routes require authentication
router.use(protect);

// Any authenticated user can view applications
router.get("/", getApplications);

// Only admin can create applications
router.post("/", authorize("admin"), createApplication);
router.patch("/:id", authorize("admin"), updateApplication);

module.exports = router;
