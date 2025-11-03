import express from "express";
import { getWorks, createWork, updateWork, deleteWork } from "../controllers/workController.js";

const router = express.Router();

router.get("/", getWorks);
router.post("/", createWork);
router.put("/:id", updateWork);
router.delete("/:id", deleteWork);

export default router;
