import { useState, useEffect } from "react";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { getUserStakingInfo, StakingInfo } from "../view-functions/getStakingInfo";
import { getUserTokenBalances, TokenBalances } from "../view-functions/getTokenBalances";

export function useStaking() {
  const { account } = useWallet();
  const [stakingInfo, setStakingInfo] = useState<StakingInfo>({ totalStaked: 0, pendingRewards: 0 });
  const [tokenBalances, setTokenBalances] = useState<TokenBalances>({ resortBalance: 0, timeBalance: 0 });
  const [loading, setLoading] = useState(true);

  const loadStakingData = async () => {
    if (!account) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const [info, balances] = await Promise.all([
        getUserStakingInfo(account.address),
        getUserTokenBalances(account.address),
      ]);
      setStakingInfo(info);
      setTokenBalances(balances);
    } catch (error) {
      console.error("Error loading staking data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStakingData();
  }, [account]);

  return { stakingInfo, tokenBalances, loading, refetch: loadStakingData };
}
