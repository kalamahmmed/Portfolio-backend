import Work from "../models/Work.js";

// @desc    Get all works
// @route   GET /api/works
export const getWorks = async (req, res) => {
    try {
        const works = await Work.find().sort({ createdAt: -1 });
        res.json(works);
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// @desc    Create new work
// @route   POST /api/works
export const createWork = async (req, res) => {
    try {
        const newWork = new Work(req.body);
        await newWork.save();
        res.status(201).json(newWork);
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Update work
// @route   PUT /api/works/:id
export const updateWork = async (req, res) => {
    try {
        const updatedWork = await Work.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!updatedWork) return res.status(404).json({ error: "Work not found" });
        res.json(updatedWork);
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Delete work
// @route   DELETE /api/works/:id
export const deleteWork = async (req, res) => {
    try {
        const work = await Work.findByIdAndDelete(req.params.id);
        if (!work) return res.status(404).json({ error: "Work not found" });
        res.json({ message: "Work deleted successfully" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};
