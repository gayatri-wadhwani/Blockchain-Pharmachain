// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title PharmaChain
 * @author Gayatri
 * @dev A single, all-in-one smart contract for drug registration and supply chain tracking.
 * This simplified version has no external dependencies to ensure easy verification.
 */
contract PharmaChain {

    // --- State Variables ---

    address public owner; // The deployer of the contract, acts as the Manufacturer.
    uint256 public drugCount; // A counter to ensure every drug gets a unique ID.

    // --- Data Structures ---

    struct Drug {
        uint256 id;
        string name;
        string manufacturer;
        uint256 batchNumber;
        bool isRegistered;
    }

    enum Status {
        Manufactured,
        WithDistributor,
        WithRetailer,
        SoldToConsumer
    }

    struct Transfer {
        address from;
        address to;
        uint256 timestamp;
        Status status;
    }

    // --- Mappings (On-Chain Storage) ---

    mapping(uint256 => Drug) public drugs; // Links a Drug ID to its details.
    mapping(uint256 => Transfer[]) public transferHistory; // Links a Drug ID to its array of historical transfers.

    // --- Events ---

    event DrugRegistered(uint256 indexed id, string name, uint256 batchNumber);
    event DrugTransferred(uint256 indexed drugId, address indexed to, Status status);

    // --- Constructor ---

    /**
     * @dev Sets the contract deployer as the owner (Manufacturer).
     * This constructor has NO arguments, which simplifies deployment and verification.
     */
    constructor() {
        owner = msg.sender;
    }

    // --- Core Functions ---

    /**
     * @notice Registers a new drug. Can only be called by the owner (Manufacturer).
     * @dev Creates the drug's "digital birth certificate" and its first history entry.
     * @param _name The brand name of the drug.
     * @param _manufacturer The name of the manufacturing company.
     * @param _batchNumber The specific batch number for this drug.
     */
    function registerDrug(string memory _name, string memory _manufacturer, uint256 _batchNumber) public {
        require(msg.sender == owner, "PharmaChain: Only the owner can register new drugs.");
        
        drugCount++;
        drugs[drugCount] = Drug(drugCount, _name, _manufacturer, _batchNumber, true);
        
        // Create the first history entry: "Manufactured"
        transferHistory[drugCount].push(Transfer({
            from: msg.sender,
            to: msg.sender,
            timestamp: block.timestamp,
            status: Status.Manufactured
        }));

        emit DrugRegistered(drugCount, _name, _batchNumber);
    }

    /**
     * @notice Logs the transfer of a drug to a distributor. Can only be called by the owner.
     * @dev Creates a new entry in the drug's transfer history.
     * @param _drugId The ID of the drug being transferred.
     * @param _distributor The address of the distributor receiving the drug.
     */
    function transferToDistributor(uint256 _drugId, address _distributor) public {
        require(msg.sender == owner, "PharmaChain: Only the owner can initiate a transfer.");
        require(drugs[_drugId].isRegistered, "PharmaChain: Drug is not registered.");

        // Create a new history entry for the transfer
        transferHistory[_drugId].push(Transfer({
            from: msg.sender,
            to: _distributor,
            timestamp: block.timestamp,
            status: Status.WithDistributor
        }));

        emit DrugTransferred(_drugId, _distributor, Status.WithDistributor);
    }
    
    // --- Read-Only Functions ---

    /**
     * @notice Gets the full supply chain history of a specific drug.
     * @param _drugId The ID of the drug to query.
     * @return An array of Transfer structs representing the drug's audit trail.
     */
    function getDrugHistory(uint256 _drugId) public view returns (Transfer[] memory) {
        return transferHistory[_drugId];
    }

    /**
     * @notice Gets the basic registration details of a specific drug.
     * @param _drugId The ID of the drug to query.
     * @return The Drug struct containing the drug's details.
     */
    function getDrugDetails(uint256 _drugId) public view returns (Drug memory) {
        return drugs[_drugId];
    }
}