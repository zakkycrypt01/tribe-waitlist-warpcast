import { useWriteContract, useReadContract, useAccount, useConnect } from 'wagmi';
import { CONTRACT_ABI, CONTRACT_ADDRESS } from '@/lib/contractConfig';

export function useWaitlistContractWagmi() {
  const { isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  
  const { 
    writeContract: registerForWaitlist,
    isPending,
    error: writeError
  } = useWriteContract();

  const { 
    data: totalRegistrations,
    isLoading,
    error: readError,
    refetch
  } = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi: CONTRACT_ABI,
    functionName: 'getTotalRegistrations',
  });

  // Debug output
  console.log('Total registrations:', { 
    data: totalRegistrations, 
    error: readError, 
    loading: isLoading 
  });

  const handleRegistration = async (email: string, yearsOfExperience: number, farcasterHandle: string, referralCode: string = "") => {
    try {
      if (!isConnected) {
        await connect({ connector: connectors[0] });
      }

      const hash = await registerForWaitlist({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi: CONTRACT_ABI,
        functionName: 'register',
        args: [email, yearsOfExperience, farcasterHandle, referralCode],
      });

      // Refresh total registrations after successful registration
      await refetch();
      return true;
    } catch (err: any) {
      console.error('Registration error:', err);
      return false;
    }
  };

  return {
    registerForWaitlist: handleRegistration,
    totalRegistrations: totalRegistrations ? Number(totalRegistrations) : 0,
    isLoading: isPending || isLoading,
    error: writeError?.message || readError?.message || null,
  };
}
