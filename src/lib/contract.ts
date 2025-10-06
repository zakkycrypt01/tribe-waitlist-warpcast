import { ethers, Interface, InterfaceAbi, BrowserProvider } from 'ethers';

export const getEthereumProvider = (): BrowserProvider => {
  if (typeof window !== 'undefined' && window.ethereum) {
    return new ethers.BrowserProvider(window.ethereum);
  }
  throw new Error('No Ethereum provider found. Please install MetaMask.');
};

export const getContract = async (
  address: string,
  abi: Interface | InterfaceAbi,
  withSigner = false
) => {
  const provider = getEthereumProvider();
  if (withSigner) {
    const signer = await provider.getSigner();
    return new ethers.Contract(address, abi, signer);
  }
  return new ethers.Contract(address, abi, provider);
};

export const connectWallet = async () => {
  try {
    const provider = getEthereumProvider();
    await provider.send('eth_requestAccounts', []);
    const signer = await provider.getSigner();
    return signer.getAddress();
  } catch (error) {
    console.error('Error connecting wallet:', error);
    throw error;
  }
};

export const getNetworkChainId = async () => {
  const provider = getEthereumProvider();
  const network = await provider.getNetwork();
  return network.chainId;
};