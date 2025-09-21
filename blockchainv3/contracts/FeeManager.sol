// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/access/AccessControlUpgradeable.sol";

contract FeeManager is Initializable, UUPSUpgradeable, AccessControlUpgradeable {
    bytes32 public constant UPGRADER_ROLE = keccak256("UPGRADER_ROLE");

    uint256 public makerFeeBps; // e.g. 10 = 0.1%
    uint256 public takerFeeBps; // e.g. 20 = 0.2%
    address public treasury;

    event FeesUpdated(uint256 makerFeeBps, uint256 takerFeeBps);
    event TreasuryUpdated(address treasury);

    function initialize(uint256 _makerFeeBps, uint256 _takerFeeBps, address _treasury, address admin) public initializer {
        __AccessControl_init();
        __UUPSUpgradeable_init();

        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(UPGRADER_ROLE, admin);

        makerFeeBps = _makerFeeBps;
        takerFeeBps = _takerFeeBps;
        treasury = _treasury;
    }

    function setFees(uint256 _makerFeeBps, uint256 _takerFeeBps) external onlyRole(DEFAULT_ADMIN_ROLE) {
        makerFeeBps = _makerFeeBps;
        takerFeeBps = _takerFeeBps;
        emit FeesUpdated(_makerFeeBps, _takerFeeBps);
    }

    function setTreasury(address _treasury) external onlyRole(DEFAULT_ADMIN_ROLE) {
        treasury = _treasury;
        emit TreasuryUpdated(_treasury);
    }

    function computeFees(uint256 amount, bool isMaker) external view returns (uint256) {
        uint256 bps = isMaker ? makerFeeBps : takerFeeBps;
        return (amount * bps) / 10000;
    }

    function _authorizeUpgrade(address newImplementation) internal override onlyRole(UPGRADER_ROLE) {}
}
