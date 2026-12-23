import styles from "./ThemeToggle.module.css";

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";

  return (
    <button
      className={styles.button}
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Включить светлую тему" : "Включить тёмную тему"}
    >
      <svg
        className={styles.icon}
        viewBox="0 0 24 24"
        width="20"
        height="20"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        {isDark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
          </>
        ) : (
          <path d="M16.5 13.5A6.5 6.5 0 0 1 10 5.2 7 7 0 1 0 18.8 14a6.4 6.4 0 0 1-2.3-.5Z" />
        )}
      </svg>
    </button>
  );
}

export default ThemeToggle;