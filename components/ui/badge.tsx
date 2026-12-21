import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", {
  variants: {
    variant: {
      check: "bg-check-soft text-check",
      checkSolid: "bg-white text-check",
      dark: "bg-ink text-white",
      soft: "bg-plum-soft text-plum",
      outline: "border border-field text-ink",
      chip: "bg-ground font-normal text-ink-2",
    },
  },
  defaultVariants: { variant: "soft" },
});

export function Badge({ className, variant, ...props }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
