// models/Order.js
import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    customerName: { type: String, required: true },
    email: { type: String },
    phone: { type: String },
    product: { type: String, required: true },
    quantity: { type: Number, default: 1 },
    status: { type: String, default: "Pending" } // Pending, Processing, Completed
}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema);
export default Order;
