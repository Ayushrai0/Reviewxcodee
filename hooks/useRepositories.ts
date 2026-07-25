"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";

interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  private: boolean;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  isConnected: boolean;
}

interface RepositoriesResponse {
  repos: Repository[];
  nextPage: number | null;
}

export function useRepositories() {
  const [inputValue, setInputValue] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce search input 300ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(inputValue);
    }, 300);

    return () => clearTimeout(timer);
  }, [inputValue]);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery<RepositoriesResponse>({
    queryKey: ["repositories", debouncedSearch],
    queryFn: async ({ pageParam = 1 }) => {
      const params = new URLSearchParams({
        page: String(pageParam),
      });
      if (debouncedSearch) {
        params.set("search", debouncedSearch);
      }
      const res = await fetch(`/api/repositories?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch repositories");
      return res.json();
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
  });

  // Flatten all pages into a single repos array
  const repos = data?.pages.flatMap((page) => page.repos) ?? [];

  return {
    repos,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    inputValue,
    setInputValue,
  };
}
