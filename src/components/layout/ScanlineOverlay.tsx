import styles from "./ScanlineOverlay.module.css";

export function ScanlineOverlay() {
  return (
    <div className={styles.overlay} aria-hidden="true">
      <div className={styles.scanlines} />
      <div className={styles.noise} />
    </div>
  );
}
