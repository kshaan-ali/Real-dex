// listener.js
const { io } = require("socket.io-client");

// connect to your backend WS server
const socket = io("http://localhost:3001"); // use https if your server is https

socket.on("connect", () => {
  console.log("✅ Connected to WS server:", socket.id);
});

socket.on("orderPlaced", (order) => {
  console.log("📥 Order Placed:", order);
});

socket.on("orderMatched", (trade) => {
  console.log("🔄 Order Matched:", trade);
});

socket.on("pairAdded", (pair) => {
  console.log("➕ Pair Added:", pair);
});

socket.on("disconnect", () => {
  console.log("⚠️ Disconnected from WS server");
});
