"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Star, Check } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { useConnectRepository } from "@/hooks/useConnectRepository";

interface RepoCardProps {
  repo: {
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
  };
  onConnect?: () => void;
}

export function RepoCard({ repo }: RepoCardProps) {
  const { connectRepository, isConnecting } = useConnectRepository();

  const handleConnect = () => {
    connectRepository({
      githubId: repo.id,
      name: repo.name,
      fullName: repo.full_name,
      language: repo.language,
      description: repo.description,
      private: repo.private,
      stargazersCount: repo.stargazers_count,
      forksCount: repo.forks_count,
    });
  };

  return (
    <Card className="border border-border bg-card/80 backdrop-blur-md shadow-lg transition-all hover:border-primary/20">
      <CardContent className="flex items-center justify-between gap-4 p-4">
        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-foreground truncate">
              {repo.name}
            </span>
            {repo.language && (
              <Badge className="bg-accent hover:bg-accent/80 text-muted-foreground text-[10px] border-none px-2 py-0.5">
                {repo.language}
              </Badge>
            )}
            {repo.private && (
              <Badge className="border border-border bg-transparent text-muted-foreground text-[10px] px-2 py-0.5">
                Private
              </Badge>
            )}
          </div>
          {repo.description && (
            <p className="text-xs text-muted-foreground line-clamp-1">
              {repo.description}
            </p>
          )}
          <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="h-3 w-3 text-primary/80" />
              {repo.stargazers_count.toLocaleString()}
            </span>
            <span className="text-muted-foreground/60">
              {repo.full_name}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-foreground rounded-full hover:bg-accent h-8 w-8"
            asChild
          >
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>

          {repo.isConnected ? (
            <Button
              variant="default"
              size="sm"
              disabled
              className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 hover:bg-emerald-500/10 rounded-full h-8 px-3 text-[11px] font-medium cursor-default opacity-100"
            >
              <Check className="h-3.5 w-3.5 mr-1" />
              Connected
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              className="rounded-full border-primary/35 text-primary bg-primary/5 hover:bg-primary hover:text-primary-foreground font-semibold transition-all h-8 px-3 text-[11px]"
              onClick={handleConnect}
              disabled={isConnecting}
            >
              {isConnecting ? (
                <>
                  <Spinner className="mr-1 h-3 w-3" />
                  Connecting...
                </>
              ) : (
                "Connect"
              )}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
