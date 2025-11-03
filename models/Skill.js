import mongoose from "mongoose";

const skillSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        level: { type: String, default: "Beginner" }, // Beginner, Intermediate, Expert
    },
    { timestamps: true }
);

const Skill = mongoose.model("Skill", skillSchema);
export default Skill;
