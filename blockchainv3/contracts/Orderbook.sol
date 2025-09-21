// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/access/AccessControlUpgradeable.sol";

interface IVault {
    function lock(address user, address token, uint256 amount) external;
    function unlock(address user, address token, uint256 amount) external;
    function settle(address maker, address taker, address base, address quote, uint256 price, uint256 amount, address feeManager) external;
}

interface IFeeManager {
    function computeFees(uint256 amount, bool isMaker) external view returns (uint256);
    function treasury() external view returns (address);
}

contract Orderbook is Initializable, UUPSUpgradeable, AccessControlUpgradeable {
    bytes32 public constant UPGRADER_ROLE = keccak256("UPGRADER_ROLE");

    struct Order {
        uint256 id;
        address user;
        address base;
        address quote;
        bool isBuy;
        uint256 price;
        uint256 amount;
        uint256 filled;
        bool active;
    }

    // single mapping + counter
    mapping(uint256 => Order) public orders;
    uint256 public nextOrderId;

    IVault public vault;
    IFeeManager public feeManager;
    uint256 private constant PRICE_SCALE = 1e18;

    event OrderPlaced(uint256 indexed id, address indexed user, address base, address quote, bool isBuy, uint256 price, uint256 amount);
    event OrderCancelled(uint256 indexed id, address indexed user);
    event OrderMatched(uint256 indexed buyId, uint256 indexed sellId, uint256 price, uint256 amount);

    function initialize(address _vault, address _feeManager, address admin) public initializer {
        __AccessControl_init();
        __UUPSUpgradeable_init();

        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(UPGRADER_ROLE, admin);

        vault = IVault(_vault);
        feeManager = IFeeManager(_feeManager);
        nextOrderId = 1;
    }

    function placeOrder(address base, address quote, bool isBuy, uint256 price, uint256 amount) external {
        require(amount > 0, "Invalid amount");
        require(price > 0, "Invalid price");

        // Lock funds
        if (isBuy) {
            uint256 quoteAmount = (amount * price) / PRICE_SCALE;
            vault.lock(msg.sender, quote, quoteAmount);
        } else {
            vault.lock(msg.sender, base, amount);
        }

        orders[nextOrderId] = Order({
            id: nextOrderId,
            user: msg.sender,
            base: base,
            quote: quote,
            isBuy: isBuy,
            price: price,
            amount: amount,
            filled: 0,
            active: true
        });

        emit OrderPlaced(nextOrderId, msg.sender, base, quote, isBuy, price, amount);
        nextOrderId++;
    }

    function cancelOrder(uint256 orderId) external {
        Order storage ord = orders[orderId];
        require(ord.user == msg.sender, "Not your order");
        require(ord.active, "Already inactive");

        ord.active = false;

        uint256 remainingAmount = ord.amount - ord.filled;
        if (ord.isBuy) {
            uint256 remainingQuote = (remainingAmount * ord.price) / PRICE_SCALE;
            vault.unlock(msg.sender, ord.quote, remainingQuote);
        } else {
            vault.unlock(msg.sender, ord.base, remainingAmount);
        }

        emit OrderCancelled(orderId, msg.sender);
    }

    function matchOrders(uint256 buyId, uint256 sellId) external {
        Order storage buy = orders[buyId];
        Order storage sell = orders[sellId];

        require(buy.active && sell.active, "Inactive order");
        require(buy.isBuy && !sell.isBuy, "Wrong sides");
        require(buy.base == sell.base && buy.quote == sell.quote, "Pair mismatch");
        require(buy.price >= sell.price, "No match");

        uint256 tradeAmount = _min(buy.amount - buy.filled, sell.amount - sell.filled);
        uint256 tradePrice = sell.price;

        buy.filled += tradeAmount;
        sell.filled += tradeAmount;

        if (buy.filled == buy.amount) buy.active = false;
        if (sell.filled == sell.amount) sell.active = false;

        vault.settle(sell.user, buy.user, buy.base, buy.quote, tradePrice, tradeAmount, address(feeManager));

        emit OrderMatched(buyId, sellId, tradePrice, tradeAmount);
    }

    function _min(uint256 a, uint256 b) private pure returns (uint256) {
        return a < b ? a : b;
    }

    function _authorizeUpgrade(address newImplementation) internal override onlyRole(UPGRADER_ROLE) {}
}
