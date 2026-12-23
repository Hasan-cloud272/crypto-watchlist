import styles from "./OceanBackground.module.css";

const MARKET_SWELL =
  "M0,170 C240,108 480,108 720,170 C960,232 1200,232 1440,170 C1680,108 1920,108 2160,170 C2400,232 2640,232 2880,170 L2880,900 L0,900 Z";

const WELCOME_BACK =
  "M0,390 C240,322 480,322 720,390 C960,458 1200,458 1440,390 C1680,322 1920,322 2160,390 C2400,458 2640,458 2880,390 L2880,900 L0,900 Z";

const WELCOME_FRONT =
  "M0,468 C240,402 480,402 720,468 C960,534 1200,534 1440,468 C1680,402 1920,402 2160,468 C2400,534 2640,534 2880,468 L2880,900 L0,900 Z";

function WelcomeWave({ className, fillId, path, crestOpacity }) {
  return (
    <svg
      className={className}
      viewBox="0 0 2880 900"
      preserveAspectRatio="none"
      focusable="false"
    >
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--wave-crest)" stopOpacity={crestOpacity} />
          <stop offset="34%" stopColor="var(--wave-body)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--wave-deep)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={path} fill={`url(#${fillId})`} />
    </svg>
  );
}

export default function OceanBackground({ variant = "market" }) {
  const isWelcome = variant === "welcome";

  return (
    <div
      className={`${styles.ocean} ${isWelcome ? styles.welcome : styles.market}`}
      aria-hidden="true"
    >
      <div className={styles.depth} />
      <div className={styles.stars} />
      <div className={`${styles.light} ${styles.lightA}`} />
      <div className={`${styles.light} ${styles.lightB}`} />
      <div className={`${styles.light} ${styles.lightC}`} />
      {isWelcome ? <div className={styles.horizonGlow} /> : null}
      {isWelcome ? (
        <>
          <div className={`${styles.horizonLayer} ${styles.horizonBack}`}>
            <WelcomeWave
              className={styles.horizon}
              fillId="welcome-wave-back"
              path={WELCOME_BACK}
              crestOpacity={0.28}
            />
          </div>
          <div className={`${styles.horizonLayer} ${styles.horizonFront}`}>
            <WelcomeWave
              className={styles.horizon}
              fillId="welcome-wave-front"
              path={WELCOME_FRONT}
              crestOpacity={0.4}
            />
          </div>
        </>
      ) : (
        <svg
          className={styles.swell}
          viewBox="0 0 2880 900"
          preserveAspectRatio="none"
          focusable="false"
        >
          <defs>
            <linearGradient id="ocean-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--wave-crest)" stopOpacity="0.38" />
              <stop offset="28%" stopColor="var(--wave-body)" stopOpacity="0.16" />
              <stop offset="100%" stopColor="var(--wave-deep)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={MARKET_SWELL} fill="url(#ocean-fill)" />
        </svg>
      )}
    </div>
  );
}
