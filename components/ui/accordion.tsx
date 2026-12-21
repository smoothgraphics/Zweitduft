"use client";
import { Accordion as A } from "radix-ui";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export const Accordion = A.Root;

export function AccordionItem({ className, ...props }: React.ComponentProps<typeof A.Item>) {
  return <A.Item className={cn("border-b border-line first:border-t", className)} {...props} />;
}

export function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof A.Trigger>) {
  return (
    <A.Header className="flex">
      <A.Trigger
        className={cn("group flex flex-1 items-center justify-between gap-4 py-5 text-left font-serif text-[22px] leading-snug", className)}
        {...props}
      >
        {children}
        <Plus className="size-5 shrink-0 text-plum transition-transform group-data-[state=open]:rotate-45" aria-hidden />
      </A.Trigger>
    </A.Header>
  );
}

export function AccordionContent({ className, children, ...props }: React.ComponentProps<typeof A.Content>) {
  return (
    <A.Content forceMount className="overflow-hidden data-[state=closed]:hidden" {...props}>
      <p className={cn("pb-5 text-[15px] leading-relaxed text-ink-2", className)}>{children}</p>
    </A.Content>
  );
}
