"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

interface ConnectRepoParams {
  githubId: number;
  name: string;
  fullName: string;
  language?: string | null;
  description?: string | null;
  private: boolean;
  stargazersCount: number;
  forksCount: number;
}

export function useConnectRepository() {
  const queryClient = useQueryClient();

  const { mutate: connectRepository, isPending: isConnecting } = useMutation({
    mutationFn: async (repo: ConnectRepoParams) => {
      const res = await fetch("/api/repositories/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(repo),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to connect repository");
      }

      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["repositories"] });
      toast.success("Repository connected successfully!");
    },
    onError: () => {
      toast.error("Failed to connect repository");
    },
  });

  return { connectRepository, isConnecting };
}
