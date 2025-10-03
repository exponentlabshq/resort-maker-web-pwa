import { InputTransactionData } from "@aptos-labs/wallet-adapter-react";
import { MODULE_ADDRESS } from "@/constants";

export type UnstakeFromResortArguments = {
  resortId: number;
  amount: number; // In RESORT tokens
};

export const unstakeFromResort = (args: UnstakeFromResortArguments): InputTransactionData => {
  const { resortId, amount } = args;
  return {
    data: {
      function: `${MODULE_ADDRESS}::resort_staking::unstake_from_resort`,
      functionArguments: [
        resortId.toString(),
        (amount * 1_000_000).toString(), // Convert to smallest units (6 decimals)
      ],
    },
  };
};

export const unstakeAll = (): InputTransactionData => {
  return {
    data: {
      function: `${MODULE_ADDRESS}::resort_staking::unstake_all`,
      functionArguments: [],
    },
  };
};
