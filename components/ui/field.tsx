import { cn } from "@/lib/utils";

export function Label({ className, ...props }: React.ComponentProps<"label">) {
  return <label className={cn("flex flex-col gap-1.5 text-[15px] font-semibold", className)} {...props} />;
}

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "min-h-13 w-full rounded-xl border-[1.5px] border-field bg-white px-4 text-base font-normal outline-none placeholder:text-ink-3 focus:border-plum",
        className,
      )}
      {...props}
    />
  );
}

export function Select({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <select
      className={cn("min-h-13 w-full rounded-xl border-[1.5px] border-field bg-white px-3 text-base font-normal outline-none focus:border-plum", className)}
      {...props}
    />
  );
}

export function Check({ className, children, ...props }: React.ComponentProps<"input">) {
  return (
    <label className={cn("flex items-start gap-3 text-[15px]", className)}>
      <input type="checkbox" className="mt-0.5 size-[18px] shrink-0 accent-plum" {...props} />
      <span>{children}</span>
    </label>
  );
}
