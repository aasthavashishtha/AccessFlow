
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const entitlementRoutes = require("./routes/entitlementRoutes");
const accessRequestRoutes = require("./routes/accessRequestRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/entitlements", entitlementRoutes);
app.use("/api/access-requests", accessRequestRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to AccessFlow IAM Platform!"
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};


startServer();


