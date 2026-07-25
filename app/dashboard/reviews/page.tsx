import { requireAuth } from "@/module/auth/utils/auth-utils";
import { getReviews } from "@/module/reviews/actions";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, MessageSquare, Clock } from "lucide-react";

export default async function ReviewsPage() {
  const session = await requireAuth();
  const userId = session.user.id;
  const reviews = await getReviews(userId);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Reviews</h1>
        <p className="text-xs text-muted-foreground">
          View all AI-generated code reviews for your repositories
        </p>
      </div>

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <Card className="border border-border bg-card/80 backdrop-blur-md shadow-lg">
          <CardContent className="flex flex-col items-center justify-center py-20 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted mb-4 border border-border">
              <MessageSquare className="h-5 w-5 text-muted-foreground" />
            </div>
            <h3 className="text-sm font-semibold text-foreground">No reviews yet</h3>
            <p className="text-xs text-muted-foreground max-w-sm mt-1">
              AI reviews will appear here when pull requests are opened on your
              connected repositories.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {reviews.map((review) => (
            <Card key={review.id} className="border border-border bg-card/80 backdrop-blur-md shadow-lg transition-all hover:border-primary/30">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <CardTitle className="text-sm font-semibold text-foreground">
                        {review.prTitle}
                      </CardTitle>
                      <StatusBadge status={review.status} />
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                      <span className="font-semibold text-foreground/80">
                        {review.repository.fullName}
                      </span>
                      <span>PR #{review.prNumber}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatDate(review.createdAt)}
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="rounded-full border-border bg-accent hover:bg-accent/80 text-foreground/80 hover:text-foreground text-[11px] h-7" asChild>
                    <a
                      href={review.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-3 w-3 mr-1" />
                      View on GitHub
                    </a>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                  {review.review.slice(0, 300)}
                  {review.review.length > 300 ? "..." : ""}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  switch (status) {
    case "COMPLETED":
      return (
        <Badge className="bg-emerald-600/15 text-emerald-500 border-emerald-500/20">
          Completed
        </Badge>
      );
    case "FAILED":
      return <Badge variant="destructive">Failed</Badge>;
    case "PENDING":
      return <Badge variant="secondary">Pending</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

function formatDate(date: Date): string {
  const d = new Date(date);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60_000);
  const diffHours = Math.floor(diffMs / 3_600_000);
  const diffDays = Math.floor(diffMs / 86_400_000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: d.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
  });
}
