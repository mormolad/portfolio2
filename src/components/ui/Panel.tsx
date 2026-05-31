import type { ReactNode } from "react";
import styles from "./Panel.module.css";

interface PanelProps {
  children: ReactNode;
  className?: string;
  accent?: "green" | "cyan" | "purple" | "none";
}

export function Panel({ children, className = "", accent = "none" }: PanelProps) {
  return (
    <div className={`${styles.panel} ${styles[accent]} ${className}`}>
      {children}
    </div>
  );
}
