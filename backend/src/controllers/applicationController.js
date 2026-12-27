
const Application = require("../models/Application");
const mongoose = require("mongoose");
const createAuditLog = require("../utils/auditLogger");

// Create application - Admin only
const createApplication = async (req, res) => {
  try {
    const { name, description, category } = req.body;

    if (!name || !description) {
      return res.status(400).json({
        message: "Name and description are required"
      });
    }

    const application = await Application.create({
      name,
      description,
      category
    });
    await createAuditLog({ actor: req.user._id, action: "APPLICATION_CREATED", targetType: "Application", targetId: application._id, details: "Application created", metadata: { name: application.name, category: application.category } });

    res.status(201).json({
      message: "Application created successfully",
      application
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Application already exists"
      });
    }

    res.status(500).json({
      message: "Unable to create application",
      error: error.message
    });
  }
};

// Get all active applications
const getApplications = async (req, res) => {
  try {
    const filter = req.query.includeInactive === "true" && req.user.role === "admin" ? {} : { isActive: true };
    const applications = await Application.find(filter).sort({ name: 1 });
    res.status(200).json({
      count: applications.length,
      applications
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch applications",
      error: error.message
    });
  }
};

const updateApplication = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid application ID" });
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ message: "Application not found" });
    const allowed = ["name", "description", "category", "isActive"];
    if (Object.keys(req.body).some((key) => !allowed.includes(key))) return res.status(400).json({ message: "Unsupported application field" });
    Object.assign(application, req.body);
    await application.save();
    await createAuditLog({ actor: req.user._id, action: "APPLICATION_UPDATED", targetType: "Application", targetId: application._id, details: "Application updated", metadata: { name: application.name, isActive: application.isActive } });
    res.json({ message: "Application updated", application });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "Application name already exists" });
    if (error.name === "ValidationError") return res.status(400).json({ message: "Invalid application data" });
    res.status(500).json({ message: "Unable to update application" });
  }
};

module.exports = {
  createApplication,
  getApplications,
  updateApplication
};



