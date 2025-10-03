import { InputTransactionData } from "@aptos-labs/wallet-adapter-react";
import { MODULE_ADDRESS } from "@/constants";

export const claimRewards = (): InputTransactionData => {
  return {
    data: {
      function: `${MODULE_ADDRESS}::resort_staking::claim_rewards`,
      functionArguments: [],
    },
  };
};
