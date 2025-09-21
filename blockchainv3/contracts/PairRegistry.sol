// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/access/AccessControlUpgradeable.sol";

contract PairRegistry is Initializable, UUPSUpgradeable, AccessControlUpgradeable {
    bytes32 public constant UPGRADER_ROLE = keccak256("UPGRADER_ROLE");
    bytes32 public constant PAIR_MANAGER_ROLE = keccak256("PAIR_MANAGER_ROLE");

    struct Pair {
        address base;
        address quote;
        bool active;
    }

    mapping(bytes32 => Pair) public pairs;
    bytes32[] public pairIds;

    event PairAdded(bytes32 indexed pairId, address base, address quote);
    event PairDeactivated(bytes32 indexed pairId);

    function initialize(address admin) public initializer {
        __AccessControl_init();
        __UUPSUpgradeable_init();

        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(UPGRADER_ROLE, admin);
        _grantRole(PAIR_MANAGER_ROLE, admin);
    }

    function addPair(address base, address quote) external onlyRole(PAIR_MANAGER_ROLE) returns (bytes32) {
        require(base != address(0) && quote != address(0), "Invalid tokens");
        require(base != quote, "Base and quote cannot be same");

        bytes32 pairId = keccak256(abi.encodePacked(base, quote));
        require(!pairs[pairId].active, "Pair already exists");

        pairs[pairId] = Pair(base, quote, true);
        pairIds.push(pairId);

        emit PairAdded(pairId, base, quote);
        return pairId;
    }

    function deactivatePair(bytes32 pairId) external onlyRole(PAIR_MANAGER_ROLE) {
        require(pairs[pairId].active, "Pair not active");
        pairs[pairId].active = false;

        emit PairDeactivated(pairId);
    }

    function getPair(bytes32 pairId) external view returns (Pair memory) {
        return pairs[pairId];
    }

    function _authorizeUpgrade(address newImplementation) internal override onlyRole(UPGRADER_ROLE) {}
}
