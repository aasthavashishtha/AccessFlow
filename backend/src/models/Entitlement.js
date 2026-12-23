
const mongoose = require("mongoose");

const entitlementSchema = new mongoose.Schema(
  {
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      required: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    riskLevel: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium"
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Prevent duplicate entitlement names within one application
entitlementSchema.index(
  { application: 1, name: 1 },
  { unique: true }
);

const Entitlement = mongoose.model(
  "Entitlement",
  entitlementSchema
);

module.exports = Entitlement;
