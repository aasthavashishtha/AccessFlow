
const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema(
  {
    actor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    action: {
      type: String,
      enum: [
        "ACCESS_REQUEST_CREATED",
        "ACCESS_REQUEST_APPROVED",
        "ACCESS_REQUEST_REJECTED",
        "PROVISIONING_SUCCEEDED",
        "PROVISIONING_FAILED",
        "USER_UPDATED",
        "APPLICATION_UPDATED",
        "ENTITLEMENT_UPDATED",
        "APPLICATION_CREATED",
        "ENTITLEMENT_CREATED"
      ],
      required: true
    },

    targetType: {
      type: String,
      enum: ["AccessRequest", "AccessAssignment", "User", "Application", "Entitlement"],
      required: true
    },

    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },

    affectedUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    details: {
      type: String,
      default: ""
    },

    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    }
  },
  { timestamps: true }
);

// Useful for chronological audit searches
auditLogSchema.index({ createdAt: -1 });
auditLogSchema.index({ actor: 1, createdAt: -1 });
auditLogSchema.index({ affectedUser: 1, createdAt: -1 });

const AuditLog = mongoose.model("AuditLog", auditLogSchema);

module.exports = AuditLog;
