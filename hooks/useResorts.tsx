import { useState, useEffect } from "react";
import { getAllResorts, ResortInfo } from "../view-functions/getAllResorts";

export function useResorts() {
  const [resorts, setResorts] = useState<ResortInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadResorts = async () => {
    try {
      setLoading(true);
      const data = await getAllResorts();
      setResorts(data);
      setError(null);
    } catch (err) {
      setError(err as Error);
      console.error("Error loading resorts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResorts();
  }, []);

  return { resorts, loading, error, refetch: loadResorts };
}
