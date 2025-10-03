import { aptosClient } from "@/utils/aptosClient";
import { MODULE_ADDRESS, NETWORK } from "../constants";
import { Aptos, AptosConfig, Network } from "@aptos-labs/ts-sdk";

export interface StakingInfo {
  totalStaked: number; // In RESORT tokens
  pendingRewards: number; // In TIME tokens
}

const aptos = new Aptos(new AptosConfig({ network: NETWORK as Network }));

export const getUserStakingInfo = async (userAddress: string | any): Promise<StakingInfo> => {
  try {
    // Convert address to string if it's an object
    const addressString = typeof userAddress === "string" ? userAddress : userAddress.toString();
    console.log("🔍 Debug: Fetching staking info for:", addressString);

    // Query total staked RESORT tokens
    const totalStakedResult = await aptos.view({
      payload: {
        function: `${MODULE_ADDRESS}::resort_staking::get_user_total_staked`,
        functionArguments: [addressString],
        typeArguments: [],
      },
    });

    // Query pending TIME rewards
    const pendingRewardsResult = await aptos.view({
      payload: {
        function: `${MODULE_ADDRESS}::resort_staking::get_pending_rewards`,
        functionArguments: [addressString],
        typeArguments: [],
      },
    });

    const totalStaked = Number(totalStakedResult[0]) / 1_000_000; // Convert from smallest units
    const pendingRewards = Number(pendingRewardsResult[0]) / 1_000_000; // Convert from smallest units

    console.log("✅ Debug: Total staked:", totalStaked, "RESORT");
    console.log("✅ Debug: Pending rewards:", pendingRewards, "TIME");

    return {
      totalStaked,
      pendingRewards,
    };
  } catch (error) {
    console.error("Error fetching staking info:", error);
    return {
      totalStaked: 0,
      pendingRewards: 0,
    };
  }
};
