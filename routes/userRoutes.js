const express = require("express");
const bcrypt  = require("bcryptjs");
const jwt     = require("jsonwebtoken");
const router  = express.Router();
const User    = require("../models/User");
const auth    = require("../middleware/authMiddleware");
const admin   = require("../middleware/adminMiddleware");

// Register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields are required" });
    if (await User.findOne({ email: email.trim().toLowerCase() }))
      return  res.status(400).json({ message: "Email already exists" });
    const user = await User.create({ name: name.trim(), email: email.trim().toLowerCase(), password });
    res.status(201).json({ message: "User created", user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password are required" });
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(400).json({ message: "Invalid email or password" });
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ message: "Login successful", token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Get all users (Admin)
router.get("/",    auth, admin, async (req, res) => {
  try { res.json(await User.find().select("-password")); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

// Create user (Admin)
router.post("/",   auth, admin, async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields are required" });
    if (await User.findOne({ email: email.trim().toLowerCase() }))
      return res.status(400).json({ message: "Email already exists" });
    const user = await User.create({ name: name.trim(), email: email.trim().toLowerCase(), password, role: role || "user" });
    res.status(201).json({ message: "User created", user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Delete user (Admin)
router.delete("/:id", auth, admin, async (req, res) => {
  try {
    if (req.user.id === req.params.id)
      return res.status(400).json({ message: "Cannot delete your own account" });
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
