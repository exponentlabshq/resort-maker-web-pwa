import { IUserProfile, IInvestmentTransaction } from "../types";

export const mockProfile: IUserProfile = {
  name: "Alex Thompson",
  email: "alex.thompson@example.com",
  phone: "+1 234 567 8900",
  location: "San Francisco, CA",
  isVerified: true,
  profileImage: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400",
  walletAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
  walletBalance: 15420.5,
  totalTokens: 228,
  tokenSymbol: "APT",
};

export const mockTransactions: IInvestmentTransaction[] = [
  {
    id: "1",
    propertyId: "1",
    propertyName: "Boracay Beach Villa",
    amount: 7500,
    tokens: 76,
    date: new Date("2024-01-15"),
    type: "buy",
    status: "completed",
  },
  {
    id: "2",
    propertyId: "2",
    propertyName: "Tagaytay Retreat",
    amount: 3250,
    tokens: 76,
    date: new Date("2024-01-10"),
    type: "buy",
    status: "completed",
  },
  {
    id: "3",
    propertyId: "3",
    propertyName: "Palawan Paradise",
    amount: 1790.25,
    tokens: 76,
    date: new Date("2024-01-05"),
    type: "stake",
    status: "completed",
  },
];
