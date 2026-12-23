
const express = require("express");
const router = express.Router();

const {
  createAccessRequest,
  getMyRequests,
  getManagerRequests,
  reviewAccessRequest
} = require("../controllers/accessRequestController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.use(protect);

// Employee routes
router.post("/", createAccessRequest);
router.get("/my", getMyRequests);

// Manager routes
router.get(
  "/manager",
  authorize("manager"),
  getManagerRequests
);

router.patch(
  "/:id/review",
  authorize("manager"),
  reviewAccessRequest
);

module.exports = router;
