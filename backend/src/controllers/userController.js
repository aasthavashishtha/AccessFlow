
const User = require("../models/User");
const createAuditLog = require("../utils/auditLogger");
const mongoose = require("mongoose");

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-passwordHash")
      .populate("manager", "fullName email role status")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: users.length,
      users
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch users",
      error: error.message
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: "Invalid user ID" });
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (id === req.user._id.toString() && ((req.body.status && req.body.status !== "active") || (req.body.role && req.body.role !== "admin"))) {
      return res.status(400).json({ message: "You cannot deactivate or demote your own admin account" });
    }
    const allowed = ["role", "status", "manager"];
    if (Object.keys(req.body).some((key) => !allowed.includes(key))) {
      return res.status(400).json({ message: "Only role, status and manager can be updated" });
    }
    const { role, status, manager } = req.body;
    if (role !== undefined && !["employee", "manager", "admin"].includes(role)) return res.status(400).json({ message: "Invalid role" });
    if (status !== undefined && !["active", "inactive"].includes(status)) return res.status(400).json({ message: "Invalid status" });
    if (manager !== undefined && manager !== null && !mongoose.isValidObjectId(manager)) return res.status(400).json({ message: "Invalid manager ID" });
    if (manager === id) return res.status(400).json({ message: "A user cannot manage themselves" });
    if (manager) {
      const managerUser = await User.findById(manager);
      if (!managerUser || managerUser.role !== "manager" || managerUser.status !== "active") return res.status(400).json({ message: "Choose an active manager account" });
    }
    if (role && role !== "employee") user.manager = null;
    if (role && role !== "employee" && manager) return res.status(400).json({ message: "Only employees can be assigned a manager" });
    if (role !== undefined) user.role = role;
    if (status !== undefined) user.status = status;
    if (manager !== undefined) user.manager = manager;
    await user.save();
    await createAuditLog({ actor: req.user._id, action: "USER_UPDATED", targetType: "User", targetId: user._id, affectedUser: user._id, details: "User account updated", metadata: { role: user.role, status: user.status, manager: user.manager } });
    res.json({ message: "User updated", user });
  } catch (error) {
    res.status(500).json({ message: "Unable to update user" });
  }
};

module.exports = { getAllUsers, updateUser };

