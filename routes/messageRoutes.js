import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true },
        content: { type: String, required: true },
    },
    { timestamps: true }
);

// Fix OverwriteModelError
const Message = mongoose.models.Message || mongoose.model("Message", messageSchema);

export default Message;
