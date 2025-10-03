import { useState, useEffect } from "react";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { getUserStakedResorts, UserStakedResort } from "../view-functions/getUserStakedResorts";

export function useUserStakedResorts() {
  const { account } = useWallet();
  const [stakedResorts, setStakedResorts] = useState<UserStakedResort[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadStakedResorts = async () => {
    if (!account) {
      setStakedResorts([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const data = await getUserStakedResorts(account.address.toString());
      setStakedResorts(data);
      setError(null);
    } catch (err) {
      setError(err as Error);
      console.error("Error loading staked resorts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStakedResorts();
  }, [account]);

  return { stakedResorts, loading, error, refetch: loadStakedResorts };
}
