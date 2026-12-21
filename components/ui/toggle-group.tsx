"use client";
import { ToggleGroup as T } from "radix-ui";
import { cn } from "@/lib/utils";

export const ToggleGroup = ({ className, ...props }: React.ComponentProps<typeof T.Root>) => (
  <T.Root className={cn("flex flex-wrap gap-2", className)} {...props} />
);

export function ToggleChip({ className, ...props }: React.ComponentProps<typeof T.Item>) {
  return (
    <T.Item
      className={cn(
        "min-h-11 rounded-full border border-field bg-white px-4 text-sm text-ink transition-colors hover:border-night data-[state=on]:border-night data-[state=on]:bg-night data-[state=on]:text-white",
        className,
      )}
      {...props}
    />
  );
}
