// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/access/AccessControlUpgradeable.sol";

contract Vault is Initializable, UUPSUpgradeable, AccessControlUpgradeable {
    bytes32 public constant UPGRADER_ROLE = keccak256("UPGRADER_ROLE");
    bytes32 public constant ORDERBOOK_ROLE = keccak256("ORDERBOOK_ROLE");

    // Available balances per user/token
    mapping(address => mapping(address => uint256)) public balances;
    // Locked balances held in escrow for open orders
    mapping(address => mapping(address => uint256)) public lockedBalances;

    event Deposited(address indexed user, address indexed token, uint256 amount);
    event Withdrawn(address indexed user, address indexed token, uint256 amount);
    event Locked(address indexed user, address indexed token, uint256 amount);
    event Unlocked(address indexed user, address indexed token, uint256 amount);
    event Settled(address indexed maker, address indexed taker, address base, address quote, uint256 price, uint256 amount);

    function initialize(address admin) public initializer {
        __AccessControl_init();
        __UUPSUpgradeable_init();

        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(UPGRADER_ROLE, admin);
    }

    /// @notice Deposit tokens into vault
    function deposit(address token, uint256 amount) external {
        require(amount > 0, "Zero amount");
        IERC20(token).transferFrom(msg.sender, address(this), amount);
        balances[msg.sender][token] += amount;
        emit Deposited(msg.sender, token, amount);
    }

    /// @notice Withdraw tokens from vault
    function withdraw(address token, uint256 amount) external {
        require(balances[msg.sender][token] >= amount, "Insufficient balance");
        balances[msg.sender][token] -= amount;
        IERC20(token).transfer(msg.sender, amount);
        emit Withdrawn(msg.sender, token, amount);
    }

    /// @notice Lock user funds for an active order
    function lock(address user, address token, uint256 amount) external onlyRole(ORDERBOOK_ROLE) {
        require(balances[user][token] >= amount, "Insufficient balance");
        balances[user][token] -= amount;
        lockedBalances[user][token] += amount;
        emit Locked(user, token, amount);
    }

    /// @notice Unlock user funds when order is cancelled
    function unlock(address user, address token, uint256 amount) external onlyRole(ORDERBOOK_ROLE) {
        require(lockedBalances[user][token] >= amount, "Insufficient locked");
        lockedBalances[user][token] -= amount;
        balances[user][token] += amount;
        emit Unlocked(user, token, amount);
    }

    /// @notice Settle a matched trade
    function settle(
        address maker,
        address taker,
        address base,
        address quote,
        uint256 price,
        uint256 amount,
        address /*feeManager*/
    ) external onlyRole(ORDERBOOK_ROLE) {
        // price uses 18-decimal fixed-point. amount uses token decimals for base.
        // quoteAmount = amount * price / 1e18
        uint256 quoteAmount = (amount * price) / 1e18;

        // Move from locked escrow to the counterparty
        require(lockedBalances[maker][base] >= amount, "Maker base not locked");
        lockedBalances[maker][base] -= amount;
        balances[taker][base] += amount;

        require(lockedBalances[taker][quote] >= quoteAmount, "Taker quote not locked");
        lockedBalances[taker][quote] -= quoteAmount;
        balances[maker][quote] += quoteAmount;

        emit Settled(maker, taker, base, quote, price, amount);
    }

    function _authorizeUpgrade(address newImplementation) internal override onlyRole(UPGRADER_ROLE) {}
}
