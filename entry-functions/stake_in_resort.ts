import { InputTransactionData } from "@aptos-labs/wallet-adapter-react";
import { MODULE_ADDRESS } from "@/constants";

export type StakeInResortArguments = {
  resortId: number;
  amount: number; // In RESORT tokens
};

export const stakeInResort = (args: StakeInResortArguments): InputTransactionData => {
  const { resortId, amount } = args;
  return {
    data: {
      function: `${MODULE_ADDRESS}::resort_staking::stake_in_resort`,
      functionArguments: [
        resortId.toString(),
        (amount * 1_000_000).toString(), // Convert to smallest units (6 decimals)
      ],
    },
  };
};
