require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const { ethers } = require("ethers");
const { orderbookAbiimport } = require("./abis/orderbook");
const { parRegAbi } = require("./abis/pairreg");
const cors = require('cors');
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// === ENV ===
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/orderbook";
const WS_RPC = process.env.WS_RPC;
const ORDERBOOK_ADDR = process.env.ORDERBOOK_ADDR;
const PAIRREG_ADDR = process.env.PAIRREG_ADDR;
const PRIVATE_KEY = process.env.PRIVATE_KEY;

// === Mongo Schemas ===
const Pair = mongoose.model("Pair", new mongoose.Schema({
  pairId: { type: String, unique: true },
  base: String,
  quote: String,
  active: Boolean,
}));

const Order = mongoose.model("Order", new mongoose.Schema({
  id: { type: String, unique: true },
  user: String,
  base: String,
  quote: String,
  isBuy: Boolean,
  price: String,
  amount: String,
  filled: { type: Number, default: 0 },
  active: { type: Boolean, default: true },
  matched: { type: Boolean, default: false },
  txHash: String,
}));

const Trade = mongoose.model("Trade", new mongoose.Schema({
  tradeId: { type: String, unique: true },
  buyId: String,
  sellId: String,
  price: String,
  amount: String,
  timestamp: { type: Date, default: Date.now },
}));

// === Setup WS provider and wallet ===
const wsProvider = new ethers.WebSocketProvider(WS_RPC);
const wallet = new ethers.Wallet(PRIVATE_KEY, wsProvider);
const orderbook = new ethers.Contract(ORDERBOOK_ADDR, orderbookAbiimport, wallet);
const pairreg = new ethers.Contract(PAIRREG_ADDR, parRegAbi, wallet);

async function initWs() {
  console.log("✅ WS provider ready");

  // --- OrderPlaced ---
  orderbook.on("OrderPlaced", async (id, user, base, quote, isBuy, price, amount) => {
    const order = await Order.findOneAndUpdate(
      { id: id.toString() },
      {
        id: id.toString(),
        user,
        base,
        quote,
        isBuy,
        price: price.toString(),
        amount: amount.toString(),
        filled: 0,
        active: true,
        matched: false,
      },
      { upsert: true, new: true }
    );
    io.emit("orderPlaced", order);
  });

  // --- OrderCancelled ---
  orderbook.on("OrderCancelled", async (id) => {
    const order = await Order.findOneAndUpdate(
      { id: id.toString() },
      { active: false },
      { new: true }
    );
    io.emit("orderCancelled", order);
  });

  // --- OrderMatched ---
  orderbook.on("OrderMatched", async (buyId, sellId, price, amount, event) => {
    const tradeId = `${buyId.toString()}-${sellId.toString()}-${event.blockNumber}-${event.transactionIndex}`;

    const trade = await Trade.findOneAndUpdate(
      { tradeId },
      {
        tradeId,
        buyId: buyId.toString(),
        sellId: sellId.toString(),
        price: price.toString(),
        amount: amount.toString(),
      },
      { upsert: true, new: true }
    );

    // Update buy & sell orders
    const amountNum = parseFloat(amount.toString());
    const buyOrder = await Order.findOneAndUpdate(
      { id: buyId.toString() },
      { $inc: { filled: amountNum } }
    );
    const sellOrder = await Order.findOneAndUpdate(
      { id: sellId.toString() },
      { $inc: { filled: amountNum } }
    );

    // mark fully filled as inactive
    if (buyOrder && parseFloat(buyOrder.amount) <= (buyOrder.filled + amountNum)) {
      await Order.findOneAndUpdate({ id: buyId.toString() }, { active: false, matched: true });
    }
    if (sellOrder && parseFloat(sellOrder.amount) <= (sellOrder.filled + amountNum)) {
      await Order.findOneAndUpdate({ id: sellId.toString() }, { active: false, matched: true });
    }

    io.emit("orderMatched", trade);
  });

  // --- PairAdded ---
  pairreg.on("PairAdded", async (pairId, base, quote) => {
    const pair = await Pair.findOneAndUpdate(
      { pairId },
      { pairId, base, quote, active: true },
      { upsert: true, new: true }
    );
    io.emit("pairAdded", pair);
  });
}

// === Simple matching logic (on-chain) ===
async function matchOrdersLoop() {
  const buyOrders = await Order.find({ matched: false, isBuy: true, active: true });
  const sellOrders = await Order.find({ matched: false, isBuy: false, active: true });

  for (let buy of buyOrders) {
    for (let sell of sellOrders) {
      if (ethers.getBigInt(buy.price) >= ethers.getBigInt(sell.price) &&
          buy.base === sell.base && buy.quote === sell.quote) {
        console.log(`✅ Matching Buy ${buy.id} with Sell ${sell.id}`);
        try {
          const tx = await orderbook.matchOrders(buy.id, sell.id);
          await tx.wait();

          buy.matched = true;
          sell.matched = true;
          buy.txHash = tx.hash;
          sell.txHash = tx.hash;
          await buy.save();
          await sell.save();

          io.emit("orderMatched", { tradeId: tx.hash, buyId: buy.id, sellId: sell.id, price: buy.price, amount: buy.amount });
        } catch (err) {
          console.error("❌ Match tx failed:", err);
        }
      }
    }
  }
}

// === Express routes ===
app.use(express.json());

app.use(cors({ origin: '*' }));
app.get("/api/pairs", async (req, res) => res.json(await Pair.find()));
app.get("/api/orders", async (req, res) => res.json(await Order.find()));
app.get("/api/trades", async (req, res) => res.json(await Trade.find().sort({ timestamp: -1 }).limit(100)));

// === Socket.IO connection ===
io.on("connection", socket => console.log(`👤 User connected: ${socket.id}`));

// === Start server ===
mongoose.connect(MONGO_URI).then(async () => {
  console.log("✅ MongoDB connected");
  await initWs();
  setInterval(matchOrdersLoop, 5000); // check every 5s
  const PORT = process.env.PORT || 3001;
  server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
});

// === Graceful shutdown ===
process.on("SIGINT", async () => {
  console.log("\n🛑 Shutting down...");
  server.close();
  await mongoose.connection.close();
  console.log("✅ Closed server and DB");
  process.exit(0);
});
