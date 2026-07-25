"use client";

import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { ExternalLink, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  getConnectedRepositories,
  disconnectRepository,
  disconnectAllRepositories,
} from "@/module/settings/actions";

interface Repository {
  id: string;
  githubId: number;
  name: string;
  fullName: string;
  description: string | null;
  private: boolean;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  isConnected: boolean;
  webhookId: number | null;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

interface RepositoryListProps {
  initialRepos: Repository[];
  userId: string;
}

export function RepositoryList({ initialRepos, userId }: RepositoryListProps) {
  const queryClient = useQueryClient();

  const { data: repos = [] } = useQuery({
    queryKey: ["connected-repos"],
    queryFn: () => getConnectedRepositories(userId),
    initialData: initialRepos,
  });

  const disconnectMutation = useMutation({
    mutationFn: (repositoryId: string) =>
      disconnectRepository({ repositoryId, userId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["connected-repos"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-data"] });
      queryClient.invalidateQueries({ queryKey: ["repositories"] });
      toast.success("Repository disconnected");
    },
    onError: () => {
      toast.error("Failed to disconnect repository");
    },
  });

  const disconnectAllMutation = useMutation({
    mutationFn: () => disconnectAllRepositories({ userId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["connected-repos"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-data"] });
      queryClient.invalidateQueries({ queryKey: ["repositories"] });
      toast.success("All repositories disconnected");
    },
    onError: () => {
      toast.error("Failed to disconnect all repositories");
    },
  });

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Connected Repositories</h2>
          <p className="text-sm text-muted-foreground">
            Manage your connected GitHub repositories
          </p>
        </div>

        {repos.length > 0 && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                size="sm"
                disabled={disconnectAllMutation.isPending}
              >
                <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                Disconnect All
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will disconnect all repositories and delete all webhooks.
                  This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={() => disconnectAllMutation.mutate()}
                >
                  Confirm
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>

      {/* Repository List */}
      {repos.length > 0 ? (
        <div className="space-y-2">
          {repos.map((repo) => (
            <div
              key={repo.id}
              className="flex items-center justify-between rounded-lg border border-border bg-card p-3"
            >
              {/* Left side: repo name + link */}
              <a
                href={`https://github.com/${repo.fullName}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium text-foreground hover:underline"
              >
                {repo.fullName}
                <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
              </a>

              {/* Right side: disconnect button */}
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    disabled={disconnectMutation.isPending}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Disconnect {repo.fullName}?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      This will delete the webhook and disconnect this
                      repository. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      variant="destructive"
                      onClick={() => disconnectMutation.mutate(repo.id)}
                    >
                      Disconnect
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-12 text-center">
          <p className="text-sm text-muted-foreground">
            No repositories connected yet. Connect repos from the Repository
            page.
          </p>
        </div>
      )}
    </div>
  );
}
