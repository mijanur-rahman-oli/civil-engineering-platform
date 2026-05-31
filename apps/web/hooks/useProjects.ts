"use client";
import { useQuery } from "@tanstack/react-query";

interface QueryParams {
  page?: number;
  limit?: number;
  category?: string;
  status?: string;
}

export function useProjects(params: QueryParams = {}) {
  const { page = 1, limit = 12, category, status = "PUBLISHED" } = params;

  const searchParams = new URLSearchParams({ page: String(page), limit: String(limit), status });
  if (category) searchParams.set("category", category);

  return useQuery({
    queryKey: ["projects", params],
    queryFn: async () => {
      const res = await fetch(`/api/v1/projects?${searchParams}`);
      if (!res.ok) throw new Error("Failed to fetch projects");
      const json = await res.json();
      return json.data;
    },
    staleTime: 30 * 1000,
  });
}
