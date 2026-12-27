
const Entitlement = require("../models/Entitlement");
const Application = require("../models/Application");
const mongoose = require("mongoose");
const createAuditLog = require("../utils/auditLogger");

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
    const application = await Application.findOne({ _id: applicationId, isActive: true });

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
    await createAuditLog({ actor: req.user._id, action: "ENTITLEMENT_CREATED", targetType: "Entitlement", targetId: entitlement._id, details: "Entitlement created", metadata: { applicationId, name: entitlement.name, riskLevel: entitlement.riskLevel } });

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

    const applicationFilter = { _id: applicationId };
    if (!(req.query.includeInactive === "true" && req.user.role === "admin")) applicationFilter.isActive = true;
    const application = await Application.findOne(applicationFilter);

    if (!application) {
      return res.status(404).json({
        message: "Active application not found"
      });
    }

    const filter = { application: applicationId };
    if (!(req.query.includeInactive === "true" && req.user.role === "admin")) filter.isActive = true;
    const entitlements = await Entitlement.find(filter).sort({ name: 1 });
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

const updateEntitlement = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid entitlement ID" });
    const entitlement = await Entitlement.findById(req.params.id);
    if (!entitlement) return res.status(404).json({ message: "Entitlement not found" });
    const allowed = ["name", "description", "riskLevel", "isActive"];
    if (Object.keys(req.body).some((key) => !allowed.includes(key))) return res.status(400).json({ message: "Unsupported entitlement field" });
    Object.assign(entitlement, req.body);
    await entitlement.save();
    await createAuditLog({ actor: req.user._id, action: "ENTITLEMENT_UPDATED", targetType: "Entitlement", targetId: entitlement._id, details: "Entitlement updated", metadata: { name: entitlement.name, isActive: entitlement.isActive } });
    res.json({ message: "Entitlement updated", entitlement });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "Entitlement already exists for this application" });
    if (error.name === "ValidationError") return res.status(400).json({ message: "Invalid entitlement data" });
    res.status(500).json({ message: "Unable to update entitlement" });
  }
};

module.exports = {
  createEntitlement,
  getEntitlements,
  updateEntitlement
};



