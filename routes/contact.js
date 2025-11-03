import express from "express";
import Message from "../models/Message.js";

const router = express.Router();

// GET all messages
router.get("/", async (req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        res.json(messages);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST new message
router.post("/", async (req, res) => {
    try {
        const { name, email, content } = req.body;
        if (!name || !email || !content) return res.status(400).json({ error: "All fields required" });

        const message = new Message({ name, email, content });
        await message.save();
        res.status(201).json(message);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
