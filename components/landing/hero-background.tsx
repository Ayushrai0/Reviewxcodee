"use client";

export function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Grid pattern - theme-aware via CSS variable */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(var(--grid-color) 1px, transparent 1px),
                           linear-gradient(90deg, var(--grid-color) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Sparse star particles */}
      <div className="absolute inset-0">
        {[
          { top: "8%", left: "12%", size: 2, opacity: 0.4 },
          { top: "15%", left: "85%", size: 1.5, opacity: 0.3 },
          { top: "25%", left: "45%", size: 1, opacity: 0.25 },
          { top: "35%", left: "92%", size: 2, opacity: 0.35 },
          { top: "45%", left: "8%", size: 1.5, opacity: 0.3 },
          { top: "55%", left: "72%", size: 1, opacity: 0.2 },
          { top: "65%", left: "30%", size: 2, opacity: 0.3 },
          { top: "75%", left: "88%", size: 1.5, opacity: 0.25 },
          { top: "82%", left: "18%", size: 1, opacity: 0.35 },
          { top: "90%", left: "55%", size: 2, opacity: 0.2 },
          { top: "12%", left: "60%", size: 1, opacity: 0.3 },
          { top: "50%", left: "50%", size: 1.5, opacity: 0.15 },
        ].map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-foreground"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function HeroGlow() {
  return (
    <>
      {/* Main top-center glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-[5%] -translate-x-1/2"
        style={{
          width: "600px",
          height: "400px",
          background:
            "radial-gradient(ellipse at center, oklch(0.66 0.16 55 / 0.2) 0%, oklch(0.66 0.16 55 / 0.06) 40%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      {/* Right-side luminescence patch */}
      <div
        className="pointer-events-none absolute right-[5%] top-[30%]"
        style={{
          width: "350px",
          height: "350px",
          background:
            "radial-gradient(circle at center, oklch(0.66 0.16 55 / 0.15) 0%, oklch(0.66 0.16 55 / 0.04) 50%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      {/* Left-side luminescence patch */}
      <div
        className="pointer-events-none absolute left-[5%] top-[55%]"
        style={{
          width: "300px",
          height: "300px",
          background:
            "radial-gradient(circle at center, oklch(0.66 0.16 55 / 0.1) 0%, transparent 60%)",
          filter: "blur(50px)",
        }}
      />
    </>
  );
}

export function SparkleIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}
