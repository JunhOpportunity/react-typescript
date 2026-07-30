import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../api/user";

export function useUsers() {
  return useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
    staleTime: 1000 * 60,
  });
}
