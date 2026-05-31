"use client";

import { useEffect, useRef } from "react";
import type {
  Mission,
  Project,
  SiteContent,
  TechItem,
  TerminalContent,
} from "@/types/content";
import { useTerminal } from "@/hooks/useTerminal";
import styles from "./InteractiveTerminal.module.css";

interface InteractiveTerminalProps {
  site: SiteContent;
  projects: Project[];
  missions: Mission[];
  techStack: TechItem[];
  terminal: TerminalContent;
}

export function InteractiveTerminal({
  site,
  projects,
  missions,
  techStack,
  terminal,
}: InteractiveTerminalProps) {
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const {
    lines,
    input,
    setInput,
    handleSubmit,
    navigateHistory,
    autocomplete,
    prompt,
  } = useTerminal({ site, projects, missions, techStack, terminal });

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      navigateHistory("up");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      navigateHistory("down");
    } else if (e.key === "Tab") {
      e.preventDefault();
      autocomplete();
    }
  };

  return (
    <div
      className={styles.terminal}
      role="application"
      aria-label="Интерактивный терминал"
      onClick={() => inputRef.current?.focus()}
    >
      <div className={styles.header}>
        <span>mission-control-terminal</span>
        <span className={styles.hint}>Tab · ↑↓ · Enter</span>
      </div>
      <div ref={outputRef} className={styles.output} aria-live="polite">
        {lines.map((line, i) => (
          <div key={i} className={styles.line}>
            {line}
          </div>
        ))}
      </div>
      <div className={styles.inputRow}>
        <span className={styles.prompt}>{prompt}</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          className={styles.input}
          aria-label="Командная строка"
          autoComplete="off"
          spellCheck={false}
        />
        <span className={styles.cursor} aria-hidden="true">
          |
        </span>
      </div>
    </div>
  );
}
