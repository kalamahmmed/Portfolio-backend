// models/Experience.js
const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema({
    role: { type: String, required: true },
    companyLink: { type: String, required: false },
    companyDuration: { type: String, required: false },
    tasks: { type: [String], default: [] },
    tech: { type: [String], default: [] }, // e.g., ["React","Node"]
});

module.exports = mongoose.model("Experience", experienceSchema);
