"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { captureAttribution, track } from "@/lib/track";

export function PageView() {
  const path = usePathname();
  useEffect(() => {
    captureAttribution();
    track("page_view");
  }, [path]);
  return null;
}
