const { ethers, upgrades, network } = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const [deployer, acc2] = await ethers.getSigners();
  console.log("🚀 Deploying contracts with:", deployer.address);

  // Load JSON file or init
  const filePath = path.join(__dirname, "../deployments.json");
  let deployments = {};
  if (fs.existsSync(filePath)) {
    deployments = JSON.parse(fs.readFileSync(filePath, "utf8"));
  }

  // Deploy Mock ERC20 tokens
  const MockERC20 = await ethers.getContractFactory("MockERC20");

  const usdc = await MockERC20.deploy("Mock USDC", "USDC", 6, ethers.parseUnits("1000000", 6));
  await usdc.waitForDeployment();

  const weth = await MockERC20.deploy("Mock WETH", "WETH", 18, ethers.parseUnits("1000000", 18));
  await weth.waitForDeployment();

  // Deploy Vault
  const Vault = await ethers.getContractFactory("Vault");
  const vault = await upgrades.deployProxy(Vault, [deployer.address], { kind: "uups" });
  await vault.waitForDeployment();

  // Deploy FeeManager
  const FeeManager = await ethers.getContractFactory("FeeManager");
  const feeManager = await upgrades.deployProxy(FeeManager, [10, 20, deployer.address, deployer.address], { kind: "uups" });
  await feeManager.waitForDeployment();

  // Deploy PairRegistry
  const PairRegistry = await ethers.getContractFactory("PairRegistry");
  const pairRegistry = await upgrades.deployProxy(PairRegistry, [deployer.address], { kind: "uups" });
  await pairRegistry.waitForDeployment();

  // Deploy Orderbook
  const Orderbook = await ethers.getContractFactory("Orderbook");
  const orderbook = await upgrades.deployProxy(Orderbook, [await vault.getAddress(), await feeManager.getAddress(), deployer.address], { kind: "uups" });
  await orderbook.waitForDeployment();

  // Grant vault ORDERBOOK_ROLE
  const ORDERBOOK_ROLE = ethers.keccak256(ethers.toUtf8Bytes("ORDERBOOK_ROLE"));
  await (await vault.grantRole(ORDERBOOK_ROLE, await orderbook.getAddress())).wait();
  // const ORDERBOOK_ROLE = ethers.keccak256(ethers.toUtf8Bytes("ORDERBOOK_ROLE"));
  const hasRole = await vault.hasRole(ORDERBOOK_ROLE, orderbook.target);
  console.log("Orderbook has ORDERBOOK_ROLE?", hasRole);


  // Transfer some tokens to acc2
  await (await usdc.transfer(acc2.address, ethers.parseUnits("10000", 6))).wait();
  await (await weth.transfer(acc2.address, ethers.parseUnits("100", 18))).wait();

  // Save deployment info
  deployments[network.name] = {
    deployer: deployer.address,
    acc2: acc2.address,
    contracts: {
      MockUSDC: await usdc.getAddress(),
      MockWETH: await weth.getAddress(),
      Vault: await vault.getAddress(),
      FeeManager: await feeManager.getAddress(),
      PairRegistry: await pairRegistry.getAddress(),
      Orderbook: await orderbook.getAddress(),
    },
  };

  fs.writeFileSync(filePath, JSON.stringify(deployments, null, 2));
  console.log("📄 Deployment saved to deployments.json");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
