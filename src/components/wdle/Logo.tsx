import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * WDLE / DSVV institutional logo.
 * The source PNG has a white background, so on dark surfaces we render it
 * inside a clean white rounded plate for legibility.
 */
export function Logo({
  size = "md",
  onDark = false,
  className,
}: {
  size?: "sm" | "md" | "lg";
  onDark?: boolean;
  className?: string;
}) {
  const dims =
    size === "sm" ? { h: 28 } : size === "lg" ? { h: 64 } : { h: 40 };
  return (
    <span
      className={cn(
        "inline-flex items-center overflow-hidden rounded-md bg-white",
        onDark ? "ring-1 ring-white/25 shadow-sm" : "ring-1 ring-navy-100",
        className
      )}
      style={{ height: dims.h, padding: size === "sm" ? "2px 6px" : "3px 10px" }}
    >
      <Image
        src="/dsvv-logo.png"
        alt="SDC — Dev Sanskriti Vishwavidyalaya logo"
        width={220}
        height={64}
        priority
        style={{ height: dims.h - (size === "sm" ? 8 : 10), width: "auto" }}
      />
    </span>
  );
}

export function Wordmark({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span
        className={cn(
          "text-base font-bold tracking-tight",
          onDark ? "text-white" : "text-navy-800"
        )}
      >
        WDLE
      </span>
      <span
        className={cn(
          "text-[9.5px] font-medium tracking-wide",
          onDark ? "text-electric-200" : "text-navy-500"
        )}
      >
        Website Development Learning Ecosystem
      </span>
    </span>
  );
}
