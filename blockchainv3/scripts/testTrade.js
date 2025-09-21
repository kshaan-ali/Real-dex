const { ethers, network } = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
    const [deployer, acc2] = await ethers.getSigners();
    const deployments = JSON.parse(fs.readFileSync(path.join(__dirname, "../deployments.json"), "utf8"))[network.name];

    const usdc = await ethers.getContractAt("MockERC20", deployments.contracts.MockUSDC);
    const weth = await ethers.getContractAt("MockERC20", deployments.contracts.MockWETH);
    const vault = await ethers.getContractAt("Vault", deployments.contracts.Vault);
    const orderbook = await ethers.getContractAt("Orderbook", deployments.contracts.Orderbook);
    const pairRegistry = await ethers.getContractAt("PairRegistry", deployments.contracts.PairRegistry);

    console.log("👉 Using Orderbook:", deployments.contracts.Orderbook);

    // Add WETH/USDC pair
    const tx = await pairRegistry.connect(deployer).addPair(weth.target, usdc.target);
    const receipt = await tx.wait();
    const pairId = receipt.logs[0].args.pairId;
    console.log("✅ Added pair WETH/USDC:", pairId);

    // // Approve + deposit tokens into vault
    // await (await weth.connect(deployer).approve(vault.target, ethers.parseUnits("100", 18))).wait();
    // await (await vault.connect(deployer).deposit(weth.target, ethers.parseUnits("100", 18))).wait();

    // await (await usdc.connect(acc2).approve(vault.target, ethers.parseUnits("1000", 6))).wait();
    // await (await vault.connect(acc2).deposit(usdc.target, ethers.parseUnits("1000", 6))).wait();

    // console.log("💰 Deposits complete");
    // console.log("Deployer WETH in Vault:", ethers.formatUnits(await vault.balances(deployer.address, weth.target), 18));
    // console.log("Acc2 USDC in Vault:", ethers.formatUnits(await vault.balances(acc2.address, usdc.target), 6));


    // // Place SELL order (deployer sells 10 WETH @ 100 USDC each)
    // await (await orderbook.connect(deployer).placeOrder(
    //     weth.target,
    //     usdc.target,
    //     false, // isBuy = false
    //     ethers.parseUnits("1", 6),   // price (18-decimal fixed-point)
    //     ethers.parseUnits("1", 18)
    // )).wait();
    // console.log("📤 Deployer placed SELL order");

    // // Place BUY order (acc2 buys 5 WETH @ 100 USDC each)
    // await (await orderbook.connect(acc2).placeOrder(
    //     weth.target,
    //     usdc.target,
    //     true, // isBuy = true
    //     ethers.parseUnits("1", 6),
    //     ethers.parseUnits("1", 18)
    // )).wait();
    // console.log("📥 Acc2 placed BUY order");
    // const nextOrderId = await orderbook.nextOrderId();
    // console.log("Latest order ID:", nextOrderId.toString());
    // const buyId = await orderbook.nextOrderId();

    // // Match orders
    // // const sellId = buyId - 1n; // one before it
    // // await (await orderbook.connect(deployer).matchOrders( buyId-1n,sellId-1n)).wait();
    // // console.log("⚡ Orders matched");

    // // Balances after trade
    // const acc2Weth = await vault.balances(acc2.address, weth.target);
    // const deployerUsdc = await vault.balances(deployer.address, usdc.target);

    // console.log("📊 Balances after trade:");
    // console.log("Acc2 WETH:", ethers.formatUnits(acc2Weth, 18));
    // console.log("Deployer USDC:", ethers.formatUnits(deployerUsdc, 6));
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
