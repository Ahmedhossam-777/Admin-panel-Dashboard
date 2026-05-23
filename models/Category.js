const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, lowercase: true, minlength: 2 },
}, { timestamps: true });

module.exports = mongoose.model("Category", categorySchema);