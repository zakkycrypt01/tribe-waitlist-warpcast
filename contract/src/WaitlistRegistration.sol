// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title WaitlistRegistration
 * @dev NFT-based waitlist registration system with referral tracking
 */
contract WaitlistRegistration is ERC721, Ownable {
    uint256 private _currentTokenId;
    
    struct UserProfile {
        string email;
        uint8 yearsOfExperience;
        string farcasterHandle;
        string referralCode;
        address referrer;
        uint256 registrationTime;
        uint256 tokenId;
        bool isRegistered;
    }
    
    // Mapping from address to user profile
    mapping(address => UserProfile) public userProfiles;
    
    // Mapping from email hash to address (to prevent duplicate emails)
    mapping(bytes32 => address) private emailToAddress;
    
    // Mapping from referral code to address
    mapping(string => address) public referralCodeToAddress;
    
    // Mapping to track referral counts
    mapping(address => uint256) public referralCounts;
    
    // Array to keep track of all registered users
    address[] public registeredUsers;
    
    // Base URI for token metadata
    string private _baseTokenUri;
    
    // Events
    event UserRegistered(
        address indexed user,
        uint256 indexed tokenId,
        string email,
        uint8 yearsOfExperience,
        string farcasterHandle,
        address indexed referrer
    );
    
    event ReferralUsed(
        address indexed referrer,
        address indexed referee,
        string referralCode
    );
    
    constructor(
        string memory name,
        string memory symbol,
        string memory initialBaseUri
    ) ERC721(name, symbol) Ownable(msg.sender) {
        _baseTokenUri = initialBaseUri;
    }
    
    /**
     * @dev Register a new user and mint NFT
     * @param email User's email address
     * @param yearsOfExperience Years of experience (0-255)
     * @param farcasterHandle User's Farcaster handle
     * @param referralCode Optional referral code
     */
    function register(
        string memory email,
        uint8 yearsOfExperience,
        string memory farcasterHandle,
        string memory referralCode
    ) external {
        require(!userProfiles[msg.sender].isRegistered, "Already registered");
        require(bytes(email).length > 0, "Email required");
        require(bytes(farcasterHandle).length > 0, "Farcaster handle required");
        
        bytes32 emailHash;
        assembly {
            // Load the length of the email string from memory
            let len := mload(add(email, 0x20))
            // Point to the content of the string
            let content := add(email, 0x20)
            // Hash it
            emailHash := keccak256(content, len)
        }
        require(emailToAddress[emailHash] == address(0), "Email already used");
        
        address referrer = address(0);
        
        // Process referral code if provided
        if (bytes(referralCode).length > 0) {
            referrer = referralCodeToAddress[referralCode];
            require(referrer != address(0), "Invalid referral code");
            require(referrer != msg.sender, "Cannot refer yourself");
            
            // Increment referral count
            referralCounts[referrer]++;
            
            emit ReferralUsed(referrer, msg.sender, referralCode);
        }
        
        // Mint NFT
        uint256 tokenId = _currentTokenId;
        _currentTokenId += 1;
        _safeMint(msg.sender, tokenId);
        
        // Store user profile
        userProfiles[msg.sender] = UserProfile({
            email: email,
            yearsOfExperience: yearsOfExperience,
            farcasterHandle: farcasterHandle,
            referralCode: referralCode,
            referrer: referrer,
            registrationTime: block.timestamp,
            tokenId: tokenId,
            isRegistered: true
        });
        
        // Map email to address
        emailToAddress[emailHash] = msg.sender;
        
        // Add to registered users array
        registeredUsers.push(msg.sender);
        
        emit UserRegistered(
            msg.sender,
            tokenId,
            email,
            yearsOfExperience,
            farcasterHandle,
            referrer
        );
    }
    
    /**
     * @dev Set referral code for a registered user
     * @param code Unique referral code
     */
    function setReferralCode(string memory code) external {
        require(userProfiles[msg.sender].isRegistered, "Not registered");
        require(bytes(code).length > 0, "Code cannot be empty");
        require(referralCodeToAddress[code] == address(0), "Code already taken");
        
        referralCodeToAddress[code] = msg.sender;
    }
    
    /**
     * @dev Get user profile by address
     */
    function getUserProfile(address user) external view returns (
        string memory email,
        uint8 yearsOfExperience,
        string memory farcasterHandle,
        string memory referralCode,
        address referrer,
        uint256 registrationTime,
        uint256 tokenId
    ) {
        UserProfile memory profile = userProfiles[user];
        require(profile.isRegistered, "User not registered");
        
        return (
            profile.email,
            profile.yearsOfExperience,
            profile.farcasterHandle,
            profile.referralCode,
            profile.referrer,
            profile.registrationTime,
            profile.tokenId
        );
    }
    
    /**
     * @dev Get total number of registered users
     */
    function getTotalRegistrations() external view returns (uint256) {
        return registeredUsers.length;
    }
    
    /**
     * @dev Get referral count for an address
     */
    function getReferralCount(address user) external view returns (uint256) {
        return referralCounts[user];
    }
    
    /**
     * @dev Check if an address is registered
     */
    function isRegistered(address user) external view returns (bool) {
        return userProfiles[user].isRegistered;
    }
    
    /**
     * @dev Set base URI for token metadata
     */
    function setBaseTokenUri(string memory newBaseUri) external onlyOwner {
        _baseTokenUri = newBaseUri;
    }
    
    /**
     * @dev Override base URI function
     */
    function _baseURI() internal view override returns (string memory) {
        return _baseTokenUri;
    }
    
    /**
     * @dev Prevent transfer of registration NFT (soulbound)
     * Remove this override if you want NFTs to be transferable
     */
    function _update(
        address to,
        uint256 tokenId,
        address auth
    ) internal virtual override returns (address) {
        address from = _ownerOf(tokenId);
        
        // Allow minting (from == address(0)) but prevent transfers
        if (from != address(0)) {
            require(from == address(0), "Registration NFT is non-transferable");
        }
        
        return super._update(to, tokenId, auth);
    }
    
    /**
     * @dev Get all registered users (use with caution for large datasets)
     */
    function getAllRegisteredUsers() external view returns (address[] memory) {
        return registeredUsers;
    }
}