import { useState, useEffect } from "react";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { getUserInvestedResorts, UserInvestedResort } from "../view-functions/getUserInvestedResorts";

export function useUserInvestedResorts() {
  const { account } = useWallet();
  const [investedResorts, setInvestedResorts] = useState<UserInvestedResort[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadInvestedResorts = async () => {
    if (!account) {
      setInvestedResorts([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const data = await getUserInvestedResorts(account.address.toString());
      setInvestedResorts(data);
      setError(null);
    } catch (err) {
      setError(err as Error);
      console.error("Error loading invested resorts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInvestedResorts();
  }, [account]);

  return { investedResorts, loading, error, refetch: loadInvestedResorts };
}
