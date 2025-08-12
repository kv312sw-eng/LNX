import { ethers, BrowserProvider, Contract, formatUnits } from "ethers";

declare global {
  interface Window {
    ethereum?: any;
  }
}

export interface TokenInfo {
  symbol: string;
  name: string;
  totalSupply: string;
  decimals: number;
  balance?: string;
}

// Mock contract address - replace with actual deployed contract
export const LERA_CONTRACT_ADDRESS = "0x742d35Cc6aB8...";

export const ERC20_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function totalSupply() view returns (uint256)",
  "function decimals() view returns (uint8)",
  "function balanceOf(address) view returns (uint256)",
];

export class Web3Service {
  private provider: BrowserProvider | null = null;
  private signer: ethers.Signer | null = null;

  async connect(): Promise<string> {
    if (!window.ethereum) {
      throw new Error("MetaMask not found. Please install MetaMask to continue.");
    }

    try {
      await window.ethereum.request({ method: "eth_requestAccounts" });
      this.provider = new BrowserProvider(window.ethereum);
      this.signer = await this.provider.getSigner();
      const address = await this.signer.getAddress();
      return address;
    } catch (error) {
      throw new Error("Failed to connect to MetaMask");
    }
  }

  async getTokenInfo(contractAddress: string): Promise<TokenInfo> {
    if (!this.provider) {
      throw new Error("Please connect to MetaMask first");
    }

    try {
      const contract = new ethers.Contract(contractAddress, ERC20_ABI, this.provider);
      
      const [name, symbol, totalSupply, decimals] = await Promise.all([
        contract.name(),
        contract.symbol(),
        contract.totalSupply(),
        contract.decimals(),
      ]);

      return {
        name,
        symbol,
        totalSupply: formatUnits(totalSupply, decimals),
        decimals,
      };
    } catch (error) {
      throw new Error("Failed to fetch token information");
    }
  }

  async getTokenBalance(contractAddress: string, userAddress: string): Promise<string> {
    if (!this.provider) {
      throw new Error("Please connect to MetaMask first");
    }

    try {
      const contract = new ethers.Contract(contractAddress, ERC20_ABI, this.provider);
      const balance = await contract.balanceOf(userAddress);
      const decimals = await contract.decimals();
      return formatUnits(balance, decimals);
    } catch (error) {
      throw new Error("Failed to fetch token balance");
    }
  }

  async addTokenToWallet(contractAddress: string, symbol: string, decimals: number, imageUrl?: string): Promise<void> {
    if (!window.ethereum) {
      throw new Error("MetaMask not found");
    }

    try {
      await window.ethereum.request({
        method: "wallet_watchAsset",
        params: {
          type: "ERC20",
          options: {
            address: contractAddress,
            symbol: symbol,
            decimals: decimals,
            image: imageUrl,
          },
        },
      });
    } catch (error) {
      throw new Error("Failed to add token to wallet");
    }
  }

  isConnected(): boolean {
    return this.provider !== null && this.signer !== null;
  }

  async disconnect(): Promise<void> {
    this.provider = null;
    this.signer = null;
  }
}

export const web3Service = new Web3Service();
