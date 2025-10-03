import { useQuery } from "@tanstack/react-query";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { getUserStakingInfo, StakingInfo } from "../view-functions/getStakingInfo";
import { getUserTokenBalances, TokenBalances } from "../view-functions/getTokenBalances";

export function useStaking() {
  const { account } = useWallet();

  const {
    data,
    isLoading: loading,
    refetch,
  } = useQuery({
    queryKey: ["staking", account?.address.toString()],
    queryFn: async () => {
      if (!account) {
        return {
          stakingInfo: { totalStaked: 0, pendingRewards: 0 },
          tokenBalances: { resortBalance: 0, timeBalance: 0 },
        };
      }

      const [info, balances] = await Promise.all([
        getUserStakingInfo(account.address),
        getUserTokenBalances(account.address),
      ]);

      return { stakingInfo: info, tokenBalances: balances };
    },
    enabled: !!account,
  });

  return {
    stakingInfo: data?.stakingInfo ?? { totalStaked: 0, pendingRewards: 0 },
    tokenBalances: data?.tokenBalances ?? { resortBalance: 0, timeBalance: 0 },
    loading,
    refetch,
  };
}
