
const Entitlement = require("../models/Entitlement");
const Application = require("../models/Application");

// Create entitlement - Admin only
const createEntitlement = async (req, res) => {
  try {
    const {
      applicationId,
      name,
      description,
      riskLevel
    } = req.body;

    if (!applicationId || !name || !description) {
      return res.status(400).json({
        message: "Application, name and description are required"
      });
    }

    // Verify application exists and is active
    const application = await Application.findOne({
      _id: applicationId,
      isActive: true
    });

    if (!application) {
      return res.status(404).json({
        message: "Active application not found"
      });
    }

    const entitlement = await Entitlement.create({
      application: applicationId,
      name,
      description,
      riskLevel
    });

    res.status(201).json({
      message: "Entitlement created successfully",
      entitlement
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "This entitlement already exists"
      });
    }

    if (error.name === "ValidationError" ||
        error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid entitlement data"
      });
    }

    res.status(500).json({
      message: "Unable to create entitlement",
      error: error.message
    });
  }
};

// Get entitlements for an application
const getEntitlements = async (req, res) => {
  try {
    const { applicationId } = req.params;

    const application = await Application.findOne({
      _id: applicationId,
      isActive: true
    });

    if (!application) {
      return res.status(404).json({
        message: "Active application not found"
      });
    }

    const entitlements = await Entitlement.find({
      application: applicationId,
      isActive: true
    }).sort({ name: 1 });

    res.status(200).json({
      application: application.name,
      count: entitlements.length,
      entitlements
    });

  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid application ID"
      });
    }

    res.status(500).json({
      message: "Unable to fetch entitlements",
      error: error.message
    });
  }
};

module.exports = {
  createEntitlement,
  getEntitlements
};
