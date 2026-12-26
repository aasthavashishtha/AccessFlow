
const mongoose = require("mongoose");

const accessRequestSchema = new mongoose.Schema(
  {
    requestedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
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

    requestType: {
      type: String,
      enum: ["Add", "Remove"],
      required: true
    },

    justification: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Approved",
        "Rejected",
        "Cancelled"
      ],
      default: "Pending"
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    reviewedAt: {
      type: Date,
      default: null
    },

    reviewComments: {
      type: String,
      default: ""
    },
    provisioningStatus: {
      type: String,
      enum: ["Not Started", "Success", "Failed"],
      default: "Not Started"
    },
    provisioningMessage: {
      type: String,
      default: ""
    },
    provisionedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }, 
  
);

const AccessRequest = mongoose.model(
  "AccessRequest",
  accessRequestSchema
);

module.exports = AccessRequest;
