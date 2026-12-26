
const mongoose = require("mongoose");

const AccessRequest = require("../models/AccessRequest");
const AccessAssignment = require("../models/AccessAssignment");
const Application = require("../models/Application");
const Entitlement = require("../models/Entitlement");
const createAuditLog = require("../utils/auditLogger");

const provisionAccess = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request ID"
      });
    }

    const request = await AccessRequest.findById(id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Access request not found"
      });
    }

    // Only approved requests can be provisioned
    if (request.status !== "Approved") {
      return res.status(400).json({
        success: false,
        message: "Only approved requests can be provisioned"
      });
    }

    // Prevent duplicate successful execution
    if (request.provisioningStatus === "Success") {
      return res.status(409).json({
        success: false,
        message: "This request has already been provisioned"
      });
    }

    const entitlement = await Entitlement.findById(
      request.entitlement
    );

    if (!entitlement) {
      throw new Error("Entitlement not found");
    }

    if (request.requestType === "Add") {
      const application = await Application.findById(
        request.application
      );

      if (!application || !application.isActive || !entitlement.isActive) {
        throw new Error("Application or entitlement is inactive");
      }

      let assignment = await AccessAssignment.findOne({
        user: request.requestedBy,
        entitlement: request.entitlement
      });

      if (assignment && assignment.status === "Active") {
        throw new Error("User already has this active entitlement");
      }

      if (assignment) {
        // Reactivate a previously revoked assignment
        assignment.status = "Active";
        assignment.application = request.application;
        assignment.sourceRequest = request._id;
        assignment.lastActionAt = new Date();

        await assignment.save();
      } else {
        // Create a new assignment
        await AccessAssignment.create({
          user: request.requestedBy,
          application: request.application,
          entitlement: request.entitlement,
          sourceRequest: request._id,
          status: "Active",
          lastActionAt: new Date()
        });
      }
    } else if (request.requestType === "Remove") {
      const assignment = await AccessAssignment.findOne({
        user: request.requestedBy,
        entitlement: request.entitlement,
        status: "Active"
      });

      if (!assignment) {
        throw new Error("No active entitlement assignment exists to revoke");
      }

      assignment.status = "Revoked";
      assignment.sourceRequest = request._id;
      assignment.lastActionAt = new Date();

      await assignment.save();
    }

    request.provisioningStatus = "Success";
    request.provisioningMessage =
      request.requestType === "Add"
        ? "Access granted successfully"
        : "Access revoked successfully";

    request.provisionedAt = new Date();

    await request.save();

    await createAuditLog({
        actor: req.user._id,
        action: "PROVISIONING_SUCCEEDED",
        targetType: "AccessRequest",
        targetId: request._id,
        affectedUser: request.requestedBy,
        details:
            request.requestType === "Add"
            ? "Application access granted"
            : "Application access revoked",
        metadata: {
            requestType: request.requestType,
            applicationId: request.application,
            entitlementId: request.entitlement
        }
    });

    return res.status(200).json({
      success: true,
      message: request.provisioningMessage,
      request
    });

  } catch (error) {
    // Record failed execution so it can be investigated or retried
    try {
      const request = await AccessRequest.findById(req.params.id);

      if (request && request.status === "Approved") {
        request.provisioningStatus = "Failed";
        request.provisioningMessage = error.message;
        request.provisionedAt = null;
        await request.save();

        await createAuditLog({
            actor: req.user._id,
            action: "PROVISIONING_FAILED",
            targetType: "AccessRequest",
            targetId: request._id,
            affectedUser: request.requestedBy,
            details: error.message,
            metadata: {
                requestType: request.requestType,
                applicationId: request.application,
                entitlementId: request.entitlement
            }
            });
      }
    } catch (updateError) {
      // Preserve the original provisioning error
    }

    return res.status(409).json({
      success: false,
      message: "Provisioning operation failed",
      error: error.message
    });
  }
};

const getMyAssignments = async (req, res) => {
  try {
    const assignments = await AccessAssignment.find({
      user: req.user._id
    })
      .populate("application", "name category")
      .populate("entitlement", "name riskLevel")
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      count: assignments.length,
      assignments
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch access assignments",
      error: error.message
    });
  }
};

module.exports = {
  provisionAccess,
  getMyAssignments
};
