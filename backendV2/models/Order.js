import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  user: String,
  token: String,
  amount: String,
  price: String,
  side: String,
  filled: { type: Number, default: 0 },
});

export default mongoose.model("Order", OrderSchema);
