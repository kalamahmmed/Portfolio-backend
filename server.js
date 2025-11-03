// server.js
import express from "express";
import http from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

dotenv.config();

// ---------------- ES MODULE __dirname ---------------- //
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ---------------- INIT ---------------- //
const app = express();
const server = http.createServer(app);

// ---------------- MIDDLEWARE ---------------- //
app.use(cors());
app.use(express.json());

// Serve uploaded files statically
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);
app.use("/uploads", express.static(uploadsDir));

// ---------------- DATABASE ---------------- //
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB connected"))
    .catch((err) => console.error("❌ MongoDB connection error:", err));

// ---------------- SCHEMAS ---------------- //
const Work = mongoose.model(
    "Work",
    new mongoose.Schema(
        {
            title: { type: String, required: true },
            description: { type: String, required: true },
            image: { type: String, required: true },
            link: { type: String, required: true },
            tech: { type: [String], default: [] },
        },
        { timestamps: true }
    )
);

const Order = mongoose.model(
    "Order",
    new mongoose.Schema(
        {
            name: { type: String, required: true },
            email: { type: String, required: true },
            service: { type: String, required: true },
            message: { type: String, required: true },
            status: { type: String, default: "pending" },
        },
        { timestamps: true }
    )
);

const Skill = mongoose.model(
    "Skill",
    new mongoose.Schema(
        {
            name: { type: String, required: true },
            icon: { type: String, default: "" },
        },
        { timestamps: true }
    )
);

const Message = mongoose.model(
    "Message",
    new mongoose.Schema(
        {
            name: { type: String, required: true },
            email: { type: String, required: true },
            content: { type: String, required: true },
        },
        { timestamps: true }
    )
);

const Experience = mongoose.model(
    "Experience",
    new mongoose.Schema(
        {
            role: { type: String, required: true },
            companyLink: { type: String, required: true },
            companyDuration: { type: String, required: true },
            tasks: { type: [String], default: [] },
            tech: { type: [String], default: [] },
        },
        { timestamps: true }
    )
);

const Contact = mongoose.model(
    "Contact",
    new mongoose.Schema({
        name: { type: String, required: true },
        email: { type: String, required: true },
        message: { type: String, required: true },
    })
);

// ---------------- MULTER CONFIG ---------------- //
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadsDir),
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
    },
});
const upload = multer({ storage });

// ---------------- ROUTES ---------------- //

// ---------- WORKS ----------
app.post("/api/works", async (req, res) => {
    try {
        const newWork = new Work(req.body);
        await newWork.save();
        res.status(201).json({ success: true, work: newWork });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.get("/api/works", async (req, res) => {
    try {
        const works = await Work.find().sort({ createdAt: -1 });
        res.json(works);
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.put("/api/works/:id", async (req, res) => {
    try {
        const updated = await Work.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        res.json({ success: true, work: updated });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.delete("/api/works/:id", async (req, res) => {
    try {
        await Work.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Work deleted" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// ---------- ORDERS ----------
app.post("/api/orders", async (req, res) => {
    try {
        const newOrder = new Order(req.body);
        await newOrder.save();
        res.status(201).json({ success: true, order: newOrder });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.get("/api/orders", async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.put("/api/orders/:id", async (req, res) => {
    try {
        const updated = await Order.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        res.json({ success: true, order: updated });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.delete("/api/orders/:id", async (req, res) => {
    try {
        await Order.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Order deleted" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// ---------- SKILLS ----------
app.post("/api/skills", upload.single("icon"), async (req, res) => {
    try {
        const skillData = { name: req.body.name };
        if (req.file) skillData.icon = `/uploads/${req.file.filename}`;
        const newSkill = new Skill(skillData);
        await newSkill.save();
        res.status(201).json({ success: true, skill: newSkill });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.get("/api/skills", async (req, res) => {
    try {
        const skills = await Skill.find().sort({ createdAt: -1 });
        res.json(skills);
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.delete("/api/skills/:id", async (req, res) => {
    try {
        const skill = await Skill.findById(req.params.id);
        if (skill?.icon) {
            const filePath = path.join(__dirname, skill.icon.replace("/", path.sep));
            if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        }
        await Skill.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Skill deleted" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// ---------- MESSAGES ----------
app.post("/api/messages", async (req, res) => {
    try {
        const newMessage = new Message(req.body);
        await newMessage.save();
        res.status(201).json({ success: true, message: newMessage });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.get("/api/messages", async (req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        res.json(messages);
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.delete("/api/messages/:id", async (req, res) => {
    try {
        await Message.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Message deleted" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// ---------- EXPERIENCE ----------
app.post("/api/experience", async (req, res) => {
    try {
        const newExp = new Experience(req.body);
        await newExp.save();
        res.status(201).json({ success: true, experience: newExp });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.get("/api/experience", async (req, res) => {
    try {
        const experiences = await Experience.find().sort({ createdAt: -1 });
        res.json(experiences);
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.put("/api/experience/:id", async (req, res) => {
    try {
        const updated = await Experience.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        res.json({ success: true, experience: updated });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.delete("/api/experience/:id", async (req, res) => {
    try {
        await Experience.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Experience deleted" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});
// ---------- CONTACT ROUTES ---------- //

app.post("/api/contact", async (req, res) => {
    try {
        const { name, email, message } = req.body;
        if (!name || !email || !message) {
            return res.status(400).json({ error: "All fields are required" });
        }
        const newContact = new Contact({ name, email, message });
        await newContact.save();
        res.status(201).json({ success: true, contact: newContact });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.get("/api/contact", async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.json(contacts);
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});


// ---------------- SOCKET.IO ---------------- //
const io = new Server(server, { cors: { origin: "*", methods: ["GET", "POST", "PUT", "DELETE"] } });

io.on("connection", (socket) => {
    console.log("⚡ User connected:", socket.id);
    socket.on("disconnect", () => console.log("❌ User disconnected:", socket.id));
});

// ---------------- START SERVER ---------------- //
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
