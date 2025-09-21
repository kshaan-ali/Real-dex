import mongoose from "mongoose";

const PairSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  baseToken: String,
  quoteToken: String,
});

export default mongoose.model("Pair", PairSchema);
