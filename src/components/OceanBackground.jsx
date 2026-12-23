import styles from "./OceanBackground.module.css";

const SWELL =
  "M0,170 C240,105 430,230 710,165 C990,100 1190,240 1470,170 C1730,105 1970,235 2250,165 C2490,115 2710,215 2880,165 L2880,900 L0,900 Z";

export default function OceanBackground() {
  return (
    <div className={styles.ocean} aria-hidden="true">
      <div className={styles.depth} />
      <div className={`${styles.light} ${styles.lightA}`} />
      <div className={`${styles.light} ${styles.lightB}`} />
      <div className={`${styles.light} ${styles.lightC}`} />
      <div className={`${styles.light} ${styles.lightD}`} />
      <svg
        className={styles.swell}
        viewBox="0 0 2880 900"
        preserveAspectRatio="none"
        focusable="false"
      >
        <defs>
          <linearGradient id="ocean-swell" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--wave-crest)" stopOpacity="0.38" />
            <stop offset="28%" stopColor="var(--wave-body)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--wave-deep)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={SWELL} fill="url(#ocean-swell)" />
      </svg>
    </div>
  );
}
