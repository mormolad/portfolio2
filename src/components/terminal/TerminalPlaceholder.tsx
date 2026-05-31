import styles from "./TerminalPlaceholder.module.css";

interface TerminalPlaceholderProps {
  welcome: string[];
  prompt: string;
}

export function TerminalPlaceholder({ welcome, prompt }: TerminalPlaceholderProps) {
  return (
    <div className={styles.terminal} aria-label="Интерактивный терминал">
      <div className={styles.header}>
        <span>mission-control-terminal</span>
        <span className={styles.hint}>Tab · ↑↓ · Enter</span>
      </div>
      <div className={styles.output}>
        {welcome.map((line, i) => (
          <div key={i} className={styles.line}>
            {line}
          </div>
        ))}
      </div>
      <div className={styles.inputRow}>
        <span className={styles.prompt}>{prompt}</span>
        <span className={styles.inputGhost} aria-hidden="true" />
        <span className={styles.cursor} aria-hidden="true">
          |
        </span>
      </div>
    </div>
  );
}
