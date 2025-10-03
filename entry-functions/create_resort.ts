import { InputTransactionData } from "@aptos-labs/wallet-adapter-react";
import { MODULE_ADDRESS } from "@/constants";

export type CreateResortArguments = {
  name: string;
  location: string;
  description: string;
  imageUri: string;
  totalInvestmentNeeded: number; // In RESORT tokens
  minimumInvestment: number; // In RESORT tokens
};

export const createResort = (args: CreateResortArguments): InputTransactionData => {
  const { name, location, description, imageUri, totalInvestmentNeeded, minimumInvestment } = args;
  return {
    data: {
      function: `${MODULE_ADDRESS}::resort_registry::create_resort`,
      functionArguments: [
        name,
        location,
        description,
        imageUri,
        (totalInvestmentNeeded * 1_000_000).toString(), // Convert to smallest units
        (minimumInvestment * 1_000_000).toString(), // Convert to smallest units
      ],
    },
  };
};
