"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { LogOut, LayoutDashboard, Settings } from "lucide-react";
import { signOut, signIn } from "@/lib/auth-client";

interface ProfileDropdownProps {
  user?: {
    name: string;
    email: string;
    image?: string | null;
    plan?: string;
  } | null;
}

function GithubIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export function ProfileDropdown({ user }: ProfileDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const displayUser = user || {
    name: "Alex Chen",
    email: "alex.chen@example.com",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
    plan: "FREE",
  };

  const initials = displayUser.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-full px-2.5 py-1 transition-colors hover:bg-accent border border-border bg-background/50 backdrop-blur-md"
      >
        {displayUser.image ? (
          <img
            src={displayUser.image}
            alt={displayUser.name}
            className="h-5 w-5 rounded-full object-cover border border-border"
          />
        ) : (
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
            {initials}
          </div>
        )}
        <span className="text-xs font-normal text-foreground/80">
          {displayUser.name}
        </span>
        <span className="rounded-full bg-accent px-2 py-0.5 text-[9px] font-medium text-muted-foreground">
          {displayUser.plan === "PRO" ? "Pro" : "Member"}
        </span>
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
          <div className="border-b border-border px-4 py-3">
            <p className="text-xs font-medium text-foreground">{displayUser.name}</p>
            <p className="text-[10px] text-muted-foreground truncate">{displayUser.email}</p>
          </div>
          <div className="py-1">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
                >
                  <LayoutDashboard className="h-3.5 w-3.5 text-primary" />
                  Dashboard
                </Link>
                <Link
                  href="/dashboard/settings"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
                >
                  <Settings className="h-3.5 w-3.5" />
                  Settings
                </Link>
                <button
                  onClick={async () => {
                    await signOut({
                      fetchOptions: {
                        onSuccess: () => {
                          window.location.href = "/";
                        },
                      },
                    });
                  }}
                  className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-xs text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
                >
                  <LogOut className="h-3.5 w-3.5 text-destructive" />
                  Sign out
                </button>
              </>
            ) : (
              <button
                onClick={() =>
                  signIn.social({ provider: "github", callbackURL: "/dashboard" })
                }
                className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-xs text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
              >
                <GithubIcon className="h-3.5 w-3.5 text-primary" />
                Sign in with GitHub
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
