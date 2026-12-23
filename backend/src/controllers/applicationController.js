
const Application = require("../models/Application");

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
    const applications = await Application.find({
      isActive: true
    }).sort({ name: 1 });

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

module.exports = {
  createApplication,
  getApplications
};
