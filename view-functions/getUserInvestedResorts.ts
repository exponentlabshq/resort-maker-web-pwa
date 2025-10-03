import { Aptos, AptosConfig, Network } from "@aptos-labs/ts-sdk";
import { MODULE_ADDRESS, NETWORK } from "@/constants";
import { getResortInfo, ResortInfo } from "./getResortInfo";

const aptos = new Aptos(new AptosConfig({ network: NETWORK as Network }));

export interface UserInvestedResort extends ResortInfo {
  userInvestment: number; // Amount user has invested in this resort
}

/**
 * Get all resorts where the user has invested
 */
export const getUserInvestedResorts = async (userAddress: string): Promise<UserInvestedResort[]> => {
  try {
    // Get all resort IDs
    const response = await aptos.view({
      payload: {
        function: `${MODULE_ADDRESS}::resort_registry::get_all_resort_ids`,
        functionArguments: [],
      },
    });

    const resortIds = response[0] as number[];

    // For each resort, check if user has invested
    const investedResortsPromises = resortIds.map(async (resortId) => {
      try {
        // Check user's investment amount in this resort
        const investmentResponse = await aptos.view({
          payload: {
            function: `${MODULE_ADDRESS}::resort_registry::get_investor_amount`,
            functionArguments: [resortId.toString(), userAddress],
          },
        });

        const investmentAmount = Number(investmentResponse[0]) / 1_000_000; // Convert from smallest units

        // Only include if user has invested
        if (investmentAmount > 0) {
          const resortInfo = await getResortInfo(resortId);
          if (resortInfo) {
            return {
              ...resortInfo,
              userInvestment: investmentAmount,
            };
          }
        }
        return null;
      } catch (error) {
        console.error(`Error checking investment for resort ${resortId}:`, error);
        return null;
      }
    });

    const results = await Promise.all(investedResortsPromises);

    // Filter out nulls and return only invested resorts
    return results.filter((resort): resort is UserInvestedResort => resort !== null);
  } catch (error) {
    console.error("Error fetching user invested resorts:", error);
    return [];
  }
};
