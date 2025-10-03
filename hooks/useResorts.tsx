import { useQuery } from "@tanstack/react-query";
import { getAllResorts, ResortInfo } from "../view-functions/getAllResorts";

export function useResorts() {
  const {
    data: resorts = [],
    isLoading: loading,
    error,
    refetch,
  } = useQuery<ResortInfo[], Error>({
    queryKey: ["resorts"],
    queryFn: getAllResorts,
  });

  return { resorts, loading, error, refetch };
}
