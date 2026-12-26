
const User = require("../models/User");
const Application = require("../models/Application");
const AccessRequest = require("../models/AccessRequest");
const AccessAssignment = require("../models/AccessAssignment");
const AuditLog = require("../models/AuditLog");

// ADMIN DASHBOARD
const getAdminDashboard = async (req, res) => {
  try {
    const [
      totalUsers,
      activeUsers,
      totalApplications,
      activeApplications,
      totalRequests,
      pendingRequests,
      approvedRequests,
      rejectedRequests,
      activeAssignments,
      revokedAssignments,
      provisioningSuccess,
      provisioningFailed,
      recentAuditLogs
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ status: "active" }),

      Application.countDocuments(),
      Application.countDocuments({ isActive: true }),

      AccessRequest.countDocuments(),
      AccessRequest.countDocuments({ status: "Pending" }),
      AccessRequest.countDocuments({ status: "Approved" }),
      AccessRequest.countDocuments({ status: "Rejected" }),

      AccessAssignment.countDocuments({ status: "Active" }),
      AccessAssignment.countDocuments({ status: "Revoked" }),

      AccessRequest.countDocuments({
        provisioningStatus: "Success"
      }),
      AccessRequest.countDocuments({
        provisioningStatus: "Failed"
      }),

      AuditLog.find()
        .populate("actor", "fullName email role")
        .populate("affectedUser", "fullName email")
        .sort({ createdAt: -1 })
        .limit(10)
    ]);

    res.status(200).json({
      success: true,
      dashboard: {
        users: {
          total: totalUsers,
          active: activeUsers
        },
        applications: {
          total: totalApplications,
          active: activeApplications
        },
        requests: {
          total: totalRequests,
          pending: pendingRequests,
          approved: approvedRequests,
          rejected: rejectedRequests
        },
        assignments: {
          active: activeAssignments,
          revoked: revokedAssignments
        },
        provisioning: {
          success: provisioningSuccess,
          failed: provisioningFailed
        },
        recentAuditLogs
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load admin dashboard",
      error: error.message
    });
  }
};

// MANAGER DASHBOARD
const getManagerDashboard = async (req, res) => {
  try {
    const managerId = req.user._id;

    const [
      pendingRequests,
      approvedRequests,
      rejectedRequests,
      pendingRequestList,
      recentReviews
    ] = await Promise.all([
      AccessRequest.countDocuments({
        manager: managerId,
        status: "Pending"
      }),

      AccessRequest.countDocuments({
        manager: managerId,
        status: "Approved",
        reviewedBy: managerId
      }),

      AccessRequest.countDocuments({
        manager: managerId,
        status: "Rejected",
        reviewedBy: managerId
      }),

      AccessRequest.find({
        manager: managerId,
        status: "Pending"
      })
        .populate("requestedBy", "fullName email department")
        .populate("application", "name")
        .populate("entitlement", "name riskLevel")
        .sort({ createdAt: -1 })
        .limit(10),

      AccessRequest.find({
        manager: managerId,
        reviewedBy: managerId
      })
        .populate("requestedBy", "fullName email")
        .populate("application", "name")
        .sort({ reviewedAt: -1 })
        .limit(10)
    ]);

    res.status(200).json({
      success: true,
      dashboard: {
        requests: {
          pending: pendingRequests,
          approved: approvedRequests,
          rejected: rejectedRequests
        },
        pendingRequestList,
        recentReviews
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load manager dashboard",
      error: error.message
    });
  }
};

// EMPLOYEE DASHBOARD
const getEmployeeDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    const [
      totalRequests,
      pendingRequests,
      approvedRequests,
      rejectedRequests,
      activeAssignments,
      revokedAssignments,
      recentRequests,
      assignments
    ] = await Promise.all([
      AccessRequest.countDocuments({ requestedBy: userId }),
      AccessRequest.countDocuments({
        requestedBy: userId,
        status: "Pending"
      }),
      AccessRequest.countDocuments({
        requestedBy: userId,
        status: "Approved"
      }),
      AccessRequest.countDocuments({
        requestedBy: userId,
        status: "Rejected"
      }),

      AccessAssignment.countDocuments({
        user: userId,
        status: "Active"
      }),
      AccessAssignment.countDocuments({
        user: userId,
        status: "Revoked"
      }),

      AccessRequest.find({ requestedBy: userId })
        .populate("application", "name category")
        .populate("entitlement", "name riskLevel")
        .sort({ createdAt: -1 })
        .limit(10),

      AccessAssignment.find({ user: userId })
        .populate("application", "name category")
        .populate("entitlement", "name riskLevel")
        .sort({ updatedAt: -1 })
        .limit(10)
    ]);

    res.status(200).json({
      success: true,
      dashboard: {
        requests: {
          total: totalRequests,
          pending: pendingRequests,
          approved: approvedRequests,
          rejected: rejectedRequests
        },
        assignments: {
          active: activeAssignments,
          revoked: revokedAssignments
        },
        recentRequests,
        assignments
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load employee dashboard",
      error: error.message
    });
  }
};

module.exports = {
  getAdminDashboard,
  getManagerDashboard,
  getEmployeeDashboard
};
