// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Script} from "forge-std/Script.sol";
import {WaitlistRegistration} from "../src/WaitlistRegistration.sol";

contract Deploy is Script {
    function run() external returns (WaitlistRegistration) {
        // Begin deployment with private key from environment
        vm.startBroadcast();

        // Deploy the contract with initial parameters
        WaitlistRegistration waitlist = new WaitlistRegistration(
            "Tribe Waitlist",  // NFT name
            "TRIBE",          // NFT symbol
            "https://green-managerial-cheetah-105.mypinata.cloud/ipfs/bafybeiabuva4wnyhql67irws7m7y4x762bdqal32tckwah7cue34gcxiye" // Base URI for NFT metadata
        );

        vm.stopBroadcast();
        
        return waitlist;
    }
}