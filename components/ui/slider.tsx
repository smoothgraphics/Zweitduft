"use client";
import { Slider as S } from "radix-ui";
import { cn } from "@/lib/utils";

export function Slider({ className, ...props }: React.ComponentProps<typeof S.Root>) {
  return (
    <S.Root className={cn("relative flex h-11 w-full touch-none items-center select-none", className)} {...props}>
      <S.Track className="relative h-1.5 grow overflow-hidden rounded-full bg-plum-soft">
        <S.Range className="absolute h-full bg-plum" />
      </S.Track>
      <S.Thumb className="block size-6 rounded-full border-2 border-plum bg-white shadow focus-visible:outline-3 focus-visible:outline-plum" aria-label="Füllstand" />
    </S.Root>
  );
}
