const express  = require("express");
const router   = express.Router();
const Category = require("../models/Category");
const auth     = require("../middleware/authMiddleware");
const admin    = require("../middleware/adminMiddleware");

router.get("/", async (req, res) => {
  try { res.json(await Category.find()); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

router.post("/", auth, admin, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name?.trim()) return res.status(400).json({ message: "Name is required" });
    if (await Category.findOne({ name: name.trim().toLowerCase() }))
      return res.status(400).json({ message: "Category already exists" });
    const category = await Category.create({ name: name.trim().toLowerCase() });
    res.status(201).json({ message: "Category created", category });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put("/:id", auth, admin, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name?.trim()) return res.status(400).json({ message: "Name is required" });
    if (await Category.findOne({ name: name.trim().toLowerCase(), _id: { $ne: req.params.id } }))
      return res.status(400).json({ message: "Category name already exists" });
    const category = await Category.findByIdAndUpdate(req.params.id, { name: name.trim().toLowerCase() }, { new: true });
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json({ message: "Category updated", category });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete("/:id", auth, admin, async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json({ message: "Category deleted" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;