const express = require("express");
const User = require("../models/user");
const { protect, managerOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, managerOnly, async (req, res) => {
  const users = await User.find();
  res.json(users);
});

router.get("/count", protect, managerOnly, async (req, res) => {
  const count = await User.countDocuments();
  res.json({ count });
});

module.exports = router;