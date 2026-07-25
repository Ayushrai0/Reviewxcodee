"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Check,
  CreditCard,
  Zap,
  GitBranch,
  MessageSquare,
} from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getUserPlan } from "@/module/subscription/actions";
import { useSession } from "@/lib/auth-client";
import { toast } from "sonner";

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayResponse) => void;
  prefill: {
    name: string;
    email: string;
  };
  theme: {
    color: string;
  };
}

interface RazorpayInstance {
  open: () => void;
}

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export default function SubscriptionPage() {
  const { data: session } = useSession();
  const queryClient = useQueryClient();
  const [isProcessing, setIsProcessing] = React.useState(false);

  const { data: usage, isLoading } = useQuery({
    queryKey: ["user-plan"],
    queryFn: async () => {
      if (!session?.user?.id) return null;
      return getUserPlan(session.user.id);
    },
    enabled: !!session?.user?.id,
    staleTime: 1000 * 60 * 2,
  });

  const isPro = usage?.plan === "PRO";

  const handleUpgrade = async () => {
    if (!session?.user) return;

    setIsProcessing(true);

    try {
      // 1. Create Razorpay order
      const res = await fetch("/api/subscription/create-order", {
        method: "POST",
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to create order");
      }

      const { orderId, amount, currency, keyId } = await res.json();

      // 2. Load Razorpay script if not loaded
      await loadRazorpayScript();

      // 3. Open Razorpay checkout
      const options: RazorpayOptions = {
        key: keyId,
        amount,
        currency,
        name: "REVIEWXCODE",
        description: "Pro Plan Subscription",
        order_id: orderId,
        handler: async (response: RazorpayResponse) => {
          try {
            // 4. Verify payment
            const verifyRes = await fetch(
              "/api/subscription/verify-payment",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(response),
              }
            );

            if (!verifyRes.ok) {
              throw new Error("Payment verification failed");
            }

            toast.success("Upgraded to Pro! Enjoy unlimited access.");
            queryClient.invalidateQueries({ queryKey: ["user-plan"] });
          } catch {
            toast.error("Payment verification failed. Please contact support.");
          } finally {
            setIsProcessing(false);
          }
        },
        prefill: {
          name: session.user.name || "",
          email: session.user.email || "",
        },
        theme: {
          color: "#d97706",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong";
      toast.error(message);
      setIsProcessing(false);
    }
  };

  const freePlanFeatures = [
    "Connect up to 2 repositories",
    "2 AI reviews per month",
    "Basic AI Review",
    "Community Support",
  ];

  const proPlanFeatures = [
    "Unlimited repositories",
    "Unlimited AI Reviews",
    "Priority Support",
    "Advanced AI Reviews",
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Subscription</h1>
        <p className="text-xs text-muted-foreground">
          Manage your plan and usage limits
        </p>
      </div>

      {/* Current Usage */}
      <Card className="border border-border bg-card/80 backdrop-blur-md shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Zap className="h-4 w-4 text-primary" />
            Current Usage
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="grid gap-4 md:grid-cols-2">
              <Skeleton className="h-16 bg-muted" />
              <Skeleton className="h-16 bg-muted" />
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-muted/50 p-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                  <GitBranch className="h-3.5 w-3.5" />
                  Connected Repositories
                </div>
                <p className="text-xl font-bold text-foreground tracking-tight">
                  {usage?.connectedRepos ?? 0}
                  <span className="text-xs font-normal text-muted-foreground ml-1.5">
                    / {isPro ? "Unlimited" : usage?.limits.maxRepositories ?? 2}
                  </span>
                  <Badge className="ml-2.5 text-[9px] bg-accent hover:bg-accent/80 text-muted-foreground border-none">
                    {isPro ? "Pro" : "Free"}
                  </Badge>
                </p>
              </div>
              <div className="rounded-xl border border-border bg-muted/50 p-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                  <MessageSquare className="h-3.5 w-3.5" />
                  AI Reviews
                </div>
                <p className="text-xl font-bold text-foreground tracking-tight">
                  {usage?.reviewCount ?? 0}
                  <span className="text-xs font-normal text-muted-foreground ml-1.5">
                    / {isPro ? "Unlimited" : usage?.limits.maxReviews ?? 2}
                  </span>
                  <Badge className="ml-2.5 text-[9px] bg-accent hover:bg-accent/80 text-muted-foreground border-none">
                    {isPro ? "Pro" : "Free"}
                  </Badge>
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Plans */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Free Plan */}
        <Card className={`border bg-card/80 backdrop-blur-md shadow-lg transition-all hover:border-primary/30 ${!isPro ? "border-primary/30" : "border-border"}`}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-foreground">Free</CardTitle>
              {!isPro && (
                <Badge className="bg-primary/15 hover:bg-primary/25 text-primary border-none text-[9px]">Current Plan</Badge>
              )}
            </div>
            <p className="text-2xl font-bold text-foreground mt-2">
              ₹0
              <span className="text-xs font-normal text-muted-foreground ml-1">
                /month
              </span>
            </p>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5">
              {freePlanFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button
              variant="outline"
              className="w-full mt-6 rounded-full border-border text-muted-foreground bg-accent hover:bg-accent/80 hover:text-muted-foreground cursor-default"
              disabled
            >
              {!isPro ? "Current Plan" : "Free Plan"}
            </Button>
          </CardContent>
        </Card>

        {/* Pro Plan */}
        <Card className={`border bg-card/80 backdrop-blur-md shadow-lg transition-all hover:border-primary/40 ${isPro ? "border-primary/30" : "border-border"}`}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                <Zap className="h-4 w-4 text-primary" />
                Pro
              </CardTitle>
              {isPro && (
                <Badge className="bg-primary/15 hover:bg-primary/25 text-primary border-none text-[9px]">Current Plan</Badge>
              )}
            </div>
            <p className="text-2xl font-bold text-foreground mt-2">
              ₹100
              <span className="text-xs font-normal text-muted-foreground ml-1">
                /month
              </span>
            </p>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5">
              {proPlanFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            {isPro ? (
              <Button
                variant="outline"
                className="w-full mt-6 rounded-full border-border text-muted-foreground bg-accent hover:bg-accent/80 hover:text-muted-foreground cursor-default"
                disabled
              >
                Current Plan
              </Button>
            ) : (
              <Button
                className="w-full mt-6 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold border-none transition-all"
                onClick={handleUpgrade}
                disabled={isProcessing}
              >
                <CreditCard className="h-3.5 w-3.5 mr-2" />
                {isProcessing ? "Processing..." : "Upgrade with Razorpay"}
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function loadRazorpayScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window.Razorpay !== "undefined") {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Razorpay"));
    document.body.appendChild(script);
  });
}
