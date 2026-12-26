
const mongoose = require("mongoose");

const accessAssignmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      required: true
    },
    entitlement: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Entitlement",
      required: true
    },
    status: {
      type: String,
      enum: ["Active", "Revoked"],
      default: "Active"
    },
    sourceRequest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AccessRequest",
      required: true
    },
    lastActionAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// One assignment record per user-entitlement combination.
// A revoked assignment can later be reactivated.
accessAssignmentSchema.index(
  { user: 1, entitlement: 1 },
  { unique: true }
);

const AccessAssignment = mongoose.model(
  "AccessAssignment",
  accessAssignmentSchema
);

module.exports = AccessAssignment;
