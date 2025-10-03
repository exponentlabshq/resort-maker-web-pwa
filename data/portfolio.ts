import { IPortfolio, ITokenHolding, IPerformanceMetrics } from "../types";

export const mockHoldings: ITokenHolding[] = [
  {
    propertyId: "1",
    propertyName: "Boracay Villa",
    tokens: 76,
    percentage: 40,
    value: 7500,
    imageUrl: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=400",
  },
  {
    propertyId: "2",
    propertyName: "Tagaytay Retreat",
    tokens: 76,
    percentage: 25,
    value: 3250,
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400",
  },
  {
    propertyId: "3",
    propertyName: "Palawan Paradise",
    tokens: 76,
    percentage: 15,
    value: 1790.25,
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400",
  },
];

export const samplePortfolio: IPortfolio = {
  totalValue: 12540.25,
  change: 1260.5,
  changePercent: 12.4,
  holdings: mockHoldings,
};

export const performanceMetrics: IPerformanceMetrics = {
  totalReturn: 2580.75,
  totalReturnPercent: 25.9,
  monthlyReturn: 520.15,
  monthlyReturnPercent: 5.2,
  avgROI: 8.2,
  totalInvested: 9959.75,
};
