
const mongoose = require("mongoose");

const AccessRequest = require("../models/AccessRequest");
const Application = require("../models/Application");
const Entitlement = require("../models/Entitlement");
const createAuditLog = require("../utils/auditLogger");

// Submit an access request
const createAccessRequest = async (req, res) => {
  try {
    const {
      applicationId,
      entitlementId,
      requestType,
      justification
    } = req.body;

    // Validate required fields
    if (
      !applicationId ||
      !entitlementId ||
      !requestType ||
      !justification
    ) {
      return res.status(400).json({
        message: "Please provide all required fields"
      });
    }

    if (
      !mongoose.isValidObjectId(applicationId) ||
      !mongoose.isValidObjectId(entitlementId)
    ) {
      return res.status(400).json({
        message: "Invalid application or entitlement ID"
      });
    }

    if (!["Add", "Remove"].includes(requestType)) {
      return res.status(400).json({
        message: "Request type must be Add or Remove"
      });
    }

    if (
      typeof justification !== "string" ||
      !justification.trim() ||
      justification.trim().length > 500
    ) {
      return res.status(400).json({
        message: "Justification must be between 1 and 500 characters"
      });
    }

    // Check that application is active
    const application = await Application.findOne({
      _id: applicationId,
      isActive: true
    });

    if (!application) {
      return res.status(404).json({
        message: "Active application not found"
      });
    }

    // Check that entitlement belongs to this application
    const entitlement = await Entitlement.findOne({
      _id: entitlementId,
      application: applicationId,
      isActive: true
    });

    if (!entitlement) {
      return res.status(404).json({
        message: "Active entitlement not found for this application"
      });
    }

    if (req.user.role === "employee" && !req.user.manager) {
      return res.status(400).json({ message: "Your account needs a manager assignment before you can submit access requests. Contact an AccessFlow administrator." });
    }

    // Create request using authenticated employee identity
    const accessRequest = await AccessRequest.create({
      requestedBy: req.user._id,
      manager: req.user.manager,
      application: applicationId,
      entitlement: entitlementId,
      requestType,
      justification: justification.trim()
    });

    await createAuditLog({
      actor: req.user._id,
      action: "ACCESS_REQUEST_CREATED",
      targetType: "AccessRequest",
      targetId: accessRequest._id,
      affectedUser: req.user._id,
      details: `${requestType} access requested`,
      metadata: {
        applicationId,
        entitlementId,
        requestType
      }
    });

    res.status(201).json({
      message: "Access request submitted successfully",
      request: accessRequest
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to submit access request",
      error: error.message
    });
  }
};

// View logged-in employee's own requests
const getMyRequests = async (req, res) => {
  try {
    const requests = await AccessRequest.find({
      requestedBy: req.user._id
    })
      .populate("application", "name category")
      .populate("entitlement", "name riskLevel")
      .populate("manager", "fullName email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: requests.length,
      requests
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch access requests",
      error: error.message
    });
  }
};

const getAdminRequests = async (req, res) => {
  try {
    const status = req.query.status;
    const filter = status ? { status } : {};
    const requests = await AccessRequest.find(filter)
      .populate("requestedBy", "fullName email department")
      .populate("application", "name category")
      .populate("entitlement", "name riskLevel")
      .populate("manager", "fullName")
      .sort({ createdAt: -1 }).limit(100);
    res.json({ count: requests.length, requests });
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch access requests" });
  }
};


const getManagerRequests = async (req, res) => {
  try {
    const requests = await AccessRequest.find({
      manager: req.user._id,
      status: "Pending"
    })
      .populate("requestedBy", "fullName email department")
      .populate("application", "name category")
      .populate("entitlement", "name riskLevel")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      requests
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch manager requests",
      error: error.message
    });
  }
};

const reviewAccessRequest = async (req, res) => {
  try {
    const { decision, reviewComments = "" } = req.body;
    const { id } = req.params;

    // Validate request ID
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request ID"
      });
    }

    // Validate decision
    if (!["Approved", "Rejected"].includes(decision)) {
      return res.status(400).json({
        success: false,
        message: "Decision must be Approved or Rejected"
      });
    }

    if (
      typeof reviewComments !== "string" ||
      reviewComments.length > 500
    ) {
      return res.status(400).json({
        success: false,
        message: "Review comments must be a string of up to 500 characters"
      });
    }

    const request = await AccessRequest.findById(id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Access request not found"
      });
    }

    // Ensure this request belongs to the logged-in manager
    if (request.manager?.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to review this request"
      });
    }

    // Prevent self-approval or self-rejection
    if (request.requestedBy.toString() === req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You cannot review your own request"
      });
    }

    // Only Pending requests can be reviewed
    if (request.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "This request has already been reviewed"
      });
    }

    request.status = decision;
    request.reviewedBy = req.user._id;
    request.reviewedAt = new Date();
    request.reviewComments = reviewComments.trim();

    await request.save();

    await createAuditLog({
      actor: req.user._id,
      action:
        decision === "Approved"
          ? "ACCESS_REQUEST_APPROVED"
          : "ACCESS_REQUEST_REJECTED",
      targetType: "AccessRequest",
      targetId: request._id,
      affectedUser: request.requestedBy,
      details: `Manager ${decision.toLowerCase()} the access request`,
      metadata: {
        decision,
        reviewComments,
        requestType: request.requestType
      }
    });

    res.status(200).json({
      success: true,
      message: `Request ${decision.toLowerCase()} successfully`,
      request
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to review access request",
      error: error.message
    });
  }
};


module.exports = {
  createAccessRequest,
  getMyRequests,
  getAdminRequests,
  getManagerRequests,
  reviewAccessRequest
};  
