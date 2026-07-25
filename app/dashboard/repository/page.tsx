"use client";

import React, { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { RepoCard } from "@/components/repo-card";
import { useRepositories } from "@/hooks/useRepositories";

export default function RepositoryPage() {
  const {
    repos,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    inputValue,
    setInputValue,
  } = useRepositories();

  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Repositories</h1>
        <p className="text-xs text-muted-foreground">
          Manage and view all your GitHub repositories
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
        <Input
          placeholder="Search repositories..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="pl-9 h-9 border-border bg-card/80 backdrop-blur-md rounded-full text-xs placeholder:text-muted-foreground/60 focus-visible:ring-1 focus-visible:ring-primary/40"
        />
      </div>

      {/* Skeleton Loaders */}
      {isLoading && (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-border bg-card/80 backdrop-blur-md p-4 space-y-3 shadow-lg">
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-40 bg-muted" />
                <Skeleton className="h-4 w-16 rounded-full bg-muted" />
              </div>
              <Skeleton className="h-3 w-3/4 bg-muted" />
              <div className="flex items-center gap-3">
                <Skeleton className="h-3.5 w-12 bg-muted" />
                <Skeleton className="h-3.5 w-32 bg-muted" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Repo List */}
      {!isLoading && (
        <div className="space-y-3">
          {repos.map((repo) => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </div>
      )}

      {/* Sentinel for infinite scroll */}
      <div ref={ref} />

      {/* Loading more indicator */}
      {isFetchingNextPage && (
        <div className="flex justify-center py-4">
          <Spinner className="h-6 w-6 text-primary" />
        </div>
      )}

      {/* No more repos */}
      {!hasNextPage && repos.length > 0 && !isLoading && (
        <p className="text-center text-sm text-muted-foreground py-4">
          No more repositories
        </p>
      )}

      {/* Empty state */}
      {!isLoading && repos.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-muted-foreground">
            No repositories found
          </p>
        </div>
      )}
    </div>
  );
}
