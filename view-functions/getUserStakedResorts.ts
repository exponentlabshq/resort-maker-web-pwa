import { Aptos, AptosConfig, Network } from "@aptos-labs/ts-sdk";
import { MODULE_ADDRESS, NETWORK } from "@/constants";
import { getResortInfo, ResortInfo } from "./getResortInfo";

const aptos = new Aptos(new AptosConfig({ network: NETWORK as Network }));

export interface UserStakedResort extends ResortInfo {
  userStake: number; // Amount user has staked in this resort
}

/**
 * Get all resorts where the user has staked (new method using get_user_staked_resorts)
 */
export async function getUserStakedResorts(userAddress: string): Promise<UserStakedResort[]> {
  try {
    // Get resort IDs where user has staked
    const response = await aptos.view({
      payload: {
        function: `${MODULE_ADDRESS}::resort_staking::get_user_staked_resorts`,
        functionArguments: [userAddress],
      },
    });

    const resortIds = response[0] as number[];

    if (resortIds.length === 0) {
      return [];
    }

    // For each resort, get the stake amount and resort info
    const stakedResortsPromises = resortIds.map(async (resortId) => {
      try {
        // Get user's stake in this resort
        const stakeResponse = await aptos.view({
          payload: {
            function: `${MODULE_ADDRESS}::resort_staking::get_user_stake_in_resort`,
            functionArguments: [userAddress, resortId.toString()],
          },
        });

        const stakeAmount = Number(stakeResponse[0]) / 1_000_000; // Convert from smallest units

        // Get resort info
        const resortInfo = await getResortInfo(resortId);

        if (resortInfo && stakeAmount > 0) {
          return {
            ...resortInfo,
            userStake: stakeAmount,
          };
        }
        return null;
      } catch (error) {
        console.error(`Error fetching stake info for resort ${resortId}:`, error);
        return null;
      }
    });

    const results = await Promise.all(stakedResortsPromises);

    // Filter out nulls and return only staked resorts
    return results.filter((resort): resort is UserStakedResort => resort !== null);
  } catch (error) {
    console.error("Error fetching user staked resorts:", error);
    return [];
  }
}

/**
 * Get user's stake amount in a specific resort
 */
export async function getUserStakeInResort(userAddress: string, resortId: number): Promise<number> {
  try {
    const response = await aptos.view({
      payload: {
        function: `${MODULE_ADDRESS}::resort_staking::get_user_stake_in_resort`,
        functionArguments: [userAddress, resortId.toString()],
      },
    });

    return Number(response[0]) / 1_000_000; // Convert from smallest units
  } catch (error) {
    console.error(`Error fetching user stake for resort ${resortId}:`, error);
    return 0;
  }
}
