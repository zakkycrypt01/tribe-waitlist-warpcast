import { useState, useCallback } from 'react';
import { getContract, connectWallet, getNetworkChainId } from '@/lib/contract';
import { CONTRACT_ABI, CONTRACT_ADDRESS, SUPPORTED_CHAIN_ID } from '@/lib/contractConfig';

export const useWaitlistContract = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const registerForWaitlist = useCallback(async (username: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const chainId = await getNetworkChainId();
      
      if (chainId !== SUPPORTED_CHAIN_ID) {
        throw new Error('Please switch to Base Sepolia network');
      }
      
      await connectWallet(); // Ensure wallet is connected
      const contract = await getContract(CONTRACT_ADDRESS, CONTRACT_ABI, true);
      const tx = await contract.registerForWaitlist(username);
      await tx.wait();
      
      return true;
    } catch (err: any) {
      setError(err.message || 'Failed to register for waitlist');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getTotalRegistrations = useCallback(async () => {
    try {
      const contract = await getContract(CONTRACT_ADDRESS, CONTRACT_ABI);
      const total = await contract.totalRegistrations();
      return Number(total);
    } catch (err: any) {
      setError(err.message || 'Failed to get total registrations');
      return 0;
    }
  }, []);

  const checkRegistration = useCallback(async (address: string) => {
    try {
      const contract = await getContract(CONTRACT_ADDRESS, CONTRACT_ABI);
      const registration = await contract.waitlist(address);
      return {
        username: registration.username,
        timestamp: Number(registration.timestamp)
      };
    } catch (err: any) {
      setError(err.message || 'Failed to check registration');
      return null;
    }
  }, []);

  return {
    registerForWaitlist,
    getTotalRegistrations,
    checkRegistration,
    isLoading,
    error
  };
};