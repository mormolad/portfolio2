"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { createTerminalEngine } from "@/lib/terminal-engine";
import { scrollToSection } from "@/lib/gsap";
import type {
  Mission,
  Project,
  SiteContent,
  TechItem,
  TerminalContent,
} from "@/types/content";

interface HistoryEntry {
  input: string;
  output: string[];
}

interface UseTerminalOptions {
  site: SiteContent;
  projects: Project[];
  missions: Mission[];
  techStack: TechItem[];
  terminal: TerminalContent;
}

export function useTerminal({
  site,
  projects,
  missions,
  techStack,
  terminal,
}: UseTerminalOptions) {
  const [lines, setLines] = useState<string[]>(terminal.welcome);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [input, setInput] = useState("");
  const inputHistory = useRef<string[]>([]);

  const toggleTheme = useCallback(() => {
    const html = document.documentElement;
    const current = html.getAttribute("data-theme");
    html.setAttribute("data-theme", current === "light" ? "dark" : "light");
  }, []);

  const engine = useMemo(
    () =>
      createTerminalEngine({
        site,
        projects,
        missions,
        techStack,
        terminal,
        onThemeToggle: toggleTheme,
        onScroll: scrollToSection,
      }),
    [site, projects, missions, techStack, terminal, toggleTheme]
  );

  const runCommand = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      if (!trimmed) return;

      inputHistory.current = [...inputHistory.current, trimmed];
      setHistoryIndex(-1);

      const result = engine.execute(trimmed);

      if (result.action === "clear") {
        setLines([]);
        setHistory((h) => [...h, { input: trimmed, output: [] }]);
        return;
      }

      const newLines = [`> ${trimmed}`, ...result.lines];
      setLines((prev) => [...prev, ...newLines]);
      setHistory((h) => [...h, { input: trimmed, output: result.lines }]);
    },
    [engine]
  );

  const handleSubmit = useCallback(() => {
    runCommand(input);
    setInput("");
  }, [input, runCommand]);

  const navigateHistory = useCallback(
    (direction: "up" | "down") => {
      const hist = inputHistory.current;
      if (!hist.length) return;

      if (direction === "up") {
        const next = historyIndex + 1 >= hist.length ? hist.length - 1 : historyIndex + 1;
        setHistoryIndex(next);
        setInput(hist[hist.length - 1 - next] ?? "");
      } else {
        const next = historyIndex - 1;
        if (next < 0) {
          setHistoryIndex(-1);
          setInput("");
        } else {
          setHistoryIndex(next);
          setInput(hist[hist.length - 1 - next] ?? "");
        }
      }
    },
    [historyIndex]
  );

  const autocomplete = useCallback(() => {
    const match = engine.autocomplete(input);
    if (match) setInput(match + " ");
  }, [engine, input]);

  return {
    lines,
    input,
    setInput,
    handleSubmit,
    navigateHistory,
    autocomplete,
    prompt: terminal.prompt,
    history,
  };
}
