import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("rounded-2xl bg-white p-7", className)} {...props} />;
}

export function Eyebrow({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("text-xs font-semibold tracking-[0.14em] uppercase", className)} {...props} />;
}
