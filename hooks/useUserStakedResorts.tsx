import { useQuery } from "@tanstack/react-query";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { getUserStakedResorts, UserStakedResort } from "../view-functions/getUserStakedResorts";

export function useUserStakedResorts() {
  const { account } = useWallet();

  const {
    data: stakedResorts = [],
    isLoading: loading,
    error,
    refetch,
  } = useQuery<UserStakedResort[], Error>({
    queryKey: ["userStakedResorts", account?.address.toString()],
    queryFn: async () => {
      if (!account) return [];
      return getUserStakedResorts(account.address.toString());
    },
    enabled: !!account,
  });

  return { stakedResorts, loading, error, refetch };
}
