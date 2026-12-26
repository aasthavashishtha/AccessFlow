
const AuditLog = require("../models/AuditLog");

const createAuditLog = async ({
  actor,
  action,
  targetType,
  targetId,
  affectedUser = null,
  details = "",
  metadata = {}
}) => {
  try {
    const log = await AuditLog.create({
      actor,
      action,
      targetType,
      targetId,
      affectedUser,
      details,
      metadata
    });

    return log;
  } catch (error) {
    // Keep audit failures visible during development.
    console.error("AUDIT LOG FAILURE:", error.message);
    return null;
  }
};

module.exports = createAuditLog;
