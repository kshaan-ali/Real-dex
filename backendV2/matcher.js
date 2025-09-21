require("dotenv").config();
const { ethers } = require("ethers");
const mongoose = require("mongoose");
const Order = require("./models/Order");
const contractABI = require("./abi/Exchange.json"); // replace with actual ABI

// setup provider + wallet
const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
const contract = new ethers.Contract(process.env.CONTRACT_ADDRESS, contractABI, wallet);

// simple matching logic
async function findAndMatchOrders() {
  const buyOrders = await Order.find({ matched: false, tokenOut: "0xTokenA" }); // example
  const sellOrders = await Order.find({ matched: false, tokenIn: "0xTokenA" });

  for (let buy of buyOrders) {
    for (let sell of sellOrders) {
      // crude condition: price match
      if (ethers.getBigInt(buy.price) >= ethers.getBigInt(sell.price)) {
        console.log(`✅ Matching Buy ${buy.orderId} with Sell ${sell.orderId}`);

        try {
          const tx = await contract.matchOrders(buy.orderId, sell.orderId);
          console.log("📤 Submitted match tx:", tx.hash);

          await tx.wait();
          console.log("🎉 Match confirmed!");

          buy.matched = true;
          sell.matched = true;
          buy.txHash = tx.hash;
          sell.txHash = tx.hash;
          await buy.save();
          await sell.save();
          return; // one match at a time for simplicity
        } catch (err) {
          console.error("❌ Match tx failed:", err);
        }
      }
    }
  }
}

async function main() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("✅ Connected to MongoDB");

  setInterval(findAndMatchOrders, 10_000); // check every 10s
}

main();
