import type React from "react";

import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Separator } from "@/components/ui/separator";
import { requireAuth } from "@/module/auth/utils/auth-utils";

const DashboardLayout = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  await requireAuth();

  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset className="relative bg-background text-foreground overflow-hidden flex flex-col min-h-screen">
        {/* Background Grid Pattern */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(var(--grid-color) 1px, transparent 1px),
                             linear-gradient(90deg, var(--grid-color) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />

        {/* Ambient warm glow patches */}
        <div
          className="pointer-events-none absolute left-1/3 top-[10%] w-[500px] h-[400px]"
          style={{
            background:
              "radial-gradient(circle at center, oklch(0.66 0.16 55 / 0.1) 0%, transparent 70%)",
            filter: "blur(70px)",
          }}
        />
        <div
          className="pointer-events-none absolute right-[10%] top-[45%] w-[350px] h-[350px]"
          style={{
            background:
              "radial-gradient(circle at center, oklch(0.66 0.16 55 / 0.06) 0%, transparent 60%)",
            filter: "blur(50px)",
          }}
        />

        {/* Floating Stars */}
        <div className="pointer-events-none absolute inset-0">
          {[
            { top: "10%", left: "15%", opacity: 0.2 },
            { top: "40%", left: "80%", opacity: 0.15 },
            { top: "70%", left: "25%", opacity: 0.25 },
          ].map((star, i) => (
            <svg
              key={i}
              className="absolute text-foreground animate-pulse"
              style={{
                top: star.top,
                left: star.left,
                opacity: star.opacity,
                width: "10px",
                height: "10px",
              }}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z" />
            </svg>
          ))}
        </div>

        <header className="relative z-10 flex h-16 shrink-0 items-center gap-2 border-b border-border bg-background/60 backdrop-blur-md px-4">
          <SidebarTrigger className="-ml-1 text-muted-foreground hover:text-foreground" />
          <Separator orientation="vertical" className="mx-2 h-4 bg-border" />
          <h1 className="text-sm font-semibold tracking-tight text-foreground">
            Dashboard Workspace
          </h1>
        </header>

        <main className="relative z-10 flex-1 overflow-auto p-4 md:p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default DashboardLayout;
