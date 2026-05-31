"use client";

import type { ReactNode } from "react";
import type { SectionNav } from "@/types/content";
import { NavRail } from "./NavRail";

interface AppShellProps {
  sections: SectionNav[];
  children: ReactNode;
}

export function AppShell({ sections, children }: AppShellProps) {
  return (
    <>
      <NavRail sections={sections} />
      <main suppressHydrationWarning>{children}</main>
    </>
  );
}
