
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    department: {
      type: String,
      required: true
    },

    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    role: {
      type: String,
      enum: ["employee", "manager", "admin"],
      default: "employee"
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active"
    },

    passwordHash: {
      type: String,
      required: true,
      select: false
    }
  },
  {
    timestamps: true
  }
);

const User = mongoose.model("User", userSchema);

module.exports = User;
