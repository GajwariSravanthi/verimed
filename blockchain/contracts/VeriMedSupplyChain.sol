// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";

contract VeriMedSupplyChain is AccessControl, Pausable {
    bytes32 public constant MANUFACTURER_ROLE = keccak256("MANUFACTURER_ROLE");
    bytes32 public constant DISTRIBUTOR_ROLE = keccak256("DISTRIBUTOR_ROLE");
    bytes32 public constant PHARMACY_ROLE = keccak256("PHARMACY_ROLE");

    enum DrugStatus { Manufactured, InTransit, AtPharmacy, Sold, Recalled }

    struct Drug {
        string batchId;
        string name;
        address currentOwner;
        DrugStatus status;
        uint256 manufacturingDate;
    }

    mapping(string => Drug) public drugs;
    mapping(string => bool) public drugExists;

    event DrugMinted(string batchId, string name, address manufacturer, uint256 timestamp);
    event CustodyTransferred(string batchId, address from, address to, DrugStatus newStatus, uint256 timestamp);
    event DrugRecalled(string batchId, address recalledBy, uint256 timestamp);

    constructor() {
        // The deployer gets the Admin role, they can assign other roles.
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
    }

    // Phase 1: Manufacturer mints a new drug batch
    function registerDrug(string memory _batchId, string memory _name) public whenNotPaused onlyRole(MANUFACTURER_ROLE) {
        require(!drugExists[_batchId], "Drug batch already exists!");

        drugs[_batchId] = Drug({
            batchId: _batchId,
            name: _name,
            currentOwner: msg.sender,
            status: DrugStatus.Manufactured,
            manufacturingDate: block.timestamp
        });
        drugExists[_batchId] = true;

        emit DrugMinted(_batchId, _name, msg.sender, block.timestamp);
    }

    // Phase 2: Distributor accepts the shipment
    function transferToDistributor(string memory _batchId) public whenNotPaused onlyRole(DISTRIBUTOR_ROLE) {
        require(drugExists[_batchId], "Drug does not exist");
        require(drugs[_batchId].status == DrugStatus.Manufactured, "Invalid current status");
        
        address oldOwner = drugs[_batchId].currentOwner;
        drugs[_batchId].currentOwner = msg.sender;
        drugs[_batchId].status = DrugStatus.InTransit;

        emit CustodyTransferred(_batchId, oldOwner, msg.sender, DrugStatus.InTransit, block.timestamp);
    }

    // Phase 3: Pharmacy receives the shipment
    function receiveAtPharmacy(string memory _batchId) public whenNotPaused onlyRole(PHARMACY_ROLE) {
        require(drugExists[_batchId], "Drug does not exist");
        require(drugs[_batchId].status == DrugStatus.InTransit, "Invalid current status");

        address oldOwner = drugs[_batchId].currentOwner;
        drugs[_batchId].currentOwner = msg.sender;
        drugs[_batchId].status = DrugStatus.AtPharmacy;

        emit CustodyTransferred(_batchId, oldOwner, msg.sender, DrugStatus.AtPharmacy, block.timestamp);
    }

    // Security Feature: Admin can recall a counterfeit or dangerous drug batch
    function recallDrug(string memory _batchId) public onlyRole(DEFAULT_ADMIN_ROLE) {
        require(drugExists[_batchId], "Drug does not exist");
        drugs[_batchId].status = DrugStatus.Recalled;
        emit DrugRecalled(_batchId, msg.sender, block.timestamp);
    }

    // Circuit Breaker: Freeze all supply chain operations in case of a hack
    function pauseSystem() public onlyRole(DEFAULT_ADMIN_ROLE) {
        _pause();
    }

    function unpauseSystem() public onlyRole(DEFAULT_ADMIN_ROLE) {
        _unpause();
    }
}
