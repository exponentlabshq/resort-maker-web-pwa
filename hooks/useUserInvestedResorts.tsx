import { useQuery } from "@tanstack/react-query";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { getUserInvestedResorts, UserInvestedResort } from "../view-functions/getUserInvestedResorts";

export function useUserInvestedResorts() {
  const { account } = useWallet();

  const {
    data: investedResorts = [],
    isLoading: loading,
    error,
    refetch,
  } = useQuery<UserInvestedResort[], Error>({
    queryKey: ["userInvestedResorts", account?.address.toString()],
    queryFn: async () => {
      if (!account) return [];
      return getUserInvestedResorts(account.address.toString());
    },
    enabled: !!account,
  });

  return { investedResorts, loading, error, refetch };
}
