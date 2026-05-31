"use client";
import { useQuery } from "@tanstack/react-query";

export function useLeads(page = 1, limit = 20) {
  return useQuery({
    queryKey: ["leads", page, limit],
    queryFn: async () => {
      const res = await fetch(`/api/v1/leads?page=${page}&limit=${limit}`);
      if (!res.ok) throw new Error("Failed to fetch leads");
      const json = await res.json();
      return json.data;
    },
    staleTime: 30 * 1000,
  });
}
