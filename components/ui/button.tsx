import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-plum text-white hover:bg-plum-dark",
        secondary: "border border-ink bg-white text-ink hover:bg-ink hover:text-white",
        light: "bg-white text-night hover:bg-plum-soft",
        ghostLight: "border border-lilac text-white hover:bg-white/10",
        link: "rounded-none px-0 text-plum underline-offset-4 hover:underline",
      },
      size: { md: "min-h-13 px-7 text-base", sm: "min-h-11 px-5 text-[15px]" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Props = React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild, ...props }: Props) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
