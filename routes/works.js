const express = require("express");
const router = express.Router();
const Work = require("../models/Work");

// GET all works
router.get("/", async (req, res) => {
    try {
        const works = await Work.find();
        res.json(works);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET one work by ID
router.get("/:id", async (req, res) => {
    try {
        const work = await Work.findById(req.params.id);
        if (!work) return res.status(404).json({ message: "Work not found" });
        res.json(work);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST new work
router.post("/", async (req, res) => {
    const { title, description, image, link, tech } = req.body;
    const work = new Work({ title, description, image, link, tech });
    try {
        const newWork = await work.save();
        res.status(201).json(newWork);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
