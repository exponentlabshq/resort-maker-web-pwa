export interface IProperty {
  id: string;
  name: string;
  location: string;
  price: number;
  images: string[];
  roi: number;
  tokensAvailable: number;
  totalTokens: number;
  bedrooms: number;
  bathrooms: number;
  features: string[];
  description: string;
}

export interface ITokenHolding {
  propertyId: string;
  propertyName: string;
  tokens: number;
  percentage: number;
  value: number;
  imageUrl?: string;
}

export interface IPortfolio {
  totalValue: number;
  change: number;
  changePercent: number;
  holdings: ITokenHolding[];
}

export interface IInvestmentTransaction {
  id?: string;
  propertyId: string;
  propertyName: string;
  amount: number;
  tokens: number;
  date: Date;
  type: "buy" | "stake";
  status: "completed" | "pending" | "failed";
}

export interface IUserProfile {
  name: string;
  email: string;
  phone: string;
  location: string;
  isVerified: boolean;
  profileImage?: string;
  walletAddress?: string;
  walletBalance: number;
  totalTokens: number;
  tokenSymbol: string;
}

export interface IPerformanceMetrics {
  totalReturn: number;
  totalReturnPercent: number;
  monthlyReturn: number;
  monthlyReturnPercent: number;
  avgROI: number;
  totalInvested: number;
}
