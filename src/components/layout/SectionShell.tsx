import type { ReactNode } from "react";
import styles from "./SectionShell.module.css";

interface SectionShellProps {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
  className?: string;
}

export function SectionShell({
  id,
  number,
  title,
  children,
  className = "",
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={[styles.section, className].filter(Boolean).join(" ")}
      aria-labelledby={`${id}-title`}
    >
      <div className={styles.header}>
        <span className={styles.number}>{number}</span>
        <h2 id={`${id}-title`} className={styles.title}>
          {title}
        </h2>
      </div>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
