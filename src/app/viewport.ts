import type { Viewport } from "next";
import { getSiteContent } from "@/lib/content";

export async function generateViewport(): Promise<Viewport> {
  const site = await getSiteContent();
  return {
    themeColor: site.meta.themeColor,
    width: "device-width",
    initialScale: 1,
  };
}
