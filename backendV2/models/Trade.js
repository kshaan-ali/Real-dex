import mongoose from "mongoose";

const TradeSchema = new mongoose.Schema({
  tradeId: { type: String, required: true, unique: true },
  buyId: String,
  sellId: String,
  price: String,
  amount: String,
});

export default mongoose.model("Trade", TradeSchema);
