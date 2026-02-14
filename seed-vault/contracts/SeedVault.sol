// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title SeedVault
 * @dev Smart contract for funding bio-cultural seed vaults
 */
contract SeedVault is Ownable, ReentrancyGuard {
    
    struct Vault {
        string name;
        address communityWallet;
        uint256 fundingGoal;
        uint256 raised;        // Cumulative total raised (never decreases)
        uint256 balance;       // Current withdrawable balance
        bool exists;
        uint256 createdAt;
    }
    
    // Mapping from vault ID to Vault struct
    mapping(uint256 => Vault) public vaults;
    
    // Counter for vault IDs
    uint256 public vaultCount;
    
    // Mapping to track contributions
    mapping(uint256 => mapping(address => uint256)) public contributions;
    
    // Events
    event VaultCreated(uint256 indexed vaultId, string name, address communityWallet, uint256 fundingGoal);
    event VaultFunded(uint256 indexed vaultId, address indexed funder, uint256 amount, uint256 newTotal);
    event FundsWithdrawn(uint256 indexed vaultId, address indexed recipient, uint256 amount);
    event GoalReached(uint256 indexed vaultId, uint256 totalRaised);
    
    constructor() Ownable(msg.sender) {}
    
    /**
     * @dev Create a new seed vault
     * @param _name Name of the vault
     * @param _communityWallet Address to receive funds
     * @param _fundingGoal Funding goal in wei
     */
    function createVault(
        string memory _name,
        address _communityWallet,
        uint256 _fundingGoal
    ) external onlyOwner returns (uint256) {
        require(_communityWallet != address(0), "Invalid wallet address");
        require(_fundingGoal > 0, "Funding goal must be positive");
        
        uint256 vaultId = vaultCount++;
        
        vaults[vaultId] = Vault({
            name: _name,
            communityWallet: _communityWallet,
            fundingGoal: _fundingGoal,
            raised: 0,
            balance: 0,
            exists: true,
            createdAt: block.timestamp
        });
        
        emit VaultCreated(vaultId, _name, _communityWallet, _fundingGoal);
        
        return vaultId;
    }
    
    /**
     * @dev Fund a seed vault
     * @param _vaultId ID of the vault to fund
     */
    function fundVault(uint256 _vaultId) external payable nonReentrant {
        require(vaults[_vaultId].exists, "Vault does not exist");
        require(msg.value > 0, "Must send ETH to fund");
        
        Vault storage vault = vaults[_vaultId];
        
        vault.raised += msg.value;    // Cumulative total (never decreases)
        vault.balance += msg.value;   // Withdrawable balance
        contributions[_vaultId][msg.sender] += msg.value;
        
        emit VaultFunded(_vaultId, msg.sender, msg.value, vault.raised);
        
        // Check if goal reached
        if (vault.raised >= vault.fundingGoal) {
            emit GoalReached(_vaultId, vault.raised);
        }
    }
    
    /**
     * @dev Withdraw funds from a vault (only community wallet)
     * @param _vaultId ID of the vault
     * @param _amount Amount to withdraw
     */
    function withdrawFunds(uint256 _vaultId, uint256 _amount) external nonReentrant {
        require(vaults[_vaultId].exists, "Vault does not exist");
        Vault storage vault = vaults[_vaultId];
        require(msg.sender == vault.communityWallet, "Only community wallet can withdraw");
        require(_amount <= vault.balance, "Insufficient balance");
        
        vault.balance -= _amount;  // Only decrease balance, not raised
        
        (bool success, ) = payable(msg.sender).call{value: _amount}("");
        require(success, "Transfer failed");
        
        emit FundsWithdrawn(_vaultId, msg.sender, _amount);
    }
    
    /**
     * @dev Get vault details
     * @param _vaultId ID of the vault
     */
    function getVault(uint256 _vaultId) external view returns (
        string memory name,
        address communityWallet,
        uint256 fundingGoal,
        uint256 raised,
        uint256 balance,
        uint256 createdAt
    ) {
        require(vaults[_vaultId].exists, "Vault does not exist");
        Vault memory vault = vaults[_vaultId];
        return (vault.name, vault.communityWallet, vault.fundingGoal, vault.raised, vault.balance, vault.createdAt);
    }
    
    /**
     * @dev Get contribution amount for an address
     * @param _vaultId ID of the vault
     * @param _contributor Address of the contributor
     */
    function getContribution(uint256 _vaultId, address _contributor) external view returns (uint256) {
        return contributions[_vaultId][_contributor];
    }
    
    /**
     * @dev Get funding progress percentage
     * @param _vaultId ID of the vault
     */
    function getFundingProgress(uint256 _vaultId) external view returns (uint256) {
        require(vaults[_vaultId].exists, "Vault does not exist");
        Vault memory vault = vaults[_vaultId];
        if (vault.fundingGoal == 0) return 0;
        return (vault.raised * 100) / vault.fundingGoal;
    }
}
