import { Aptos, AptosConfig, Network } from "@aptos-labs/ts-sdk";
import { MODULE_ADDRESS, NETWORK } from "@/constants";

const aptos = new Aptos(new AptosConfig({ network: NETWORK as Network }));

export interface ResortInfo {
  id: number;
  name: string;
  location: string;
  description: string;
  imageUri: string;
  totalInvestmentNeeded: number;
  minimumInvestment: number;
  currentInvestment: number;
  isActive: boolean;
}

export const getResortInfo = async (resortId: number): Promise<ResortInfo | null> => {
  try {
    const response = await aptos.view({
      payload: {
        function: `${MODULE_ADDRESS}::resort_registry::get_resort`,
        functionArguments: [resortId.toString()],
      },
    });

    const [
      name,
      location,
      description,
      imageUri,
      totalInvestmentNeeded,
      minimumInvestment,
      currentInvestment,
      isActive,
    ] = response;

    return {
      id: resortId,
      name: name as string,
      location: location as string,
      description: description as string,
      imageUri: imageUri as string,
      totalInvestmentNeeded: Number(totalInvestmentNeeded) / 1_000_000, // Convert from smallest units
      minimumInvestment: Number(minimumInvestment) / 1_000_000, // Convert from smallest units
      currentInvestment: Number(currentInvestment) / 1_000_000, // Convert from smallest units
      isActive: isActive as boolean,
    };
  } catch (error) {
    console.error("Error fetching resort info:", error);
    return null;
  }
};
