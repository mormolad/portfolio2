import styles from "./ProgressBar.module.css";

interface ProgressBarProps {
  name: string;
  level: number;
}

export function ProgressBar({ name, level }: ProgressBarProps) {
  const filled = Math.round(level / 10);
  const empty = 10 - filled;
  const bar = "█".repeat(filled) + "░".repeat(empty);

  return (
    <div className={styles.row}>
      <span className={styles.name}>[ {name} ]</span>
      <span className={styles.bar} aria-hidden="true">
        {bar}
      </span>
      <span className={styles.level}>{level}%</span>
    </div>
  );
}
