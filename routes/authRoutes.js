const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/user");

const router = express.Router();

/* ================= SIGNUP ================= */
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: "User already exists"
      });
    }

    await User.create({ name, email, password });

    res.status(201).json({
      message: "Signup successful"
    });
  } catch (err) {
    res.status(500).json({
      message: "Signup failed"
    });
  }
});

/* ================= LOGIN ================= */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password required"
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "User does not exist"
      });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({
        message: "Incorrect password"
      });
    }

    // ❌ no token, no session
    res.json({
      message: "Login successful",
      userId: user._id,
      name: user.name
    });
  } catch (err) {
    res.status(500).json({
      message: "Login failed"
    });
  }
});

module.exports = router;
