import { useState } from "react";
import styles from "./CoinIcon.module.css";

function CoinIcon({ src, symbol }) {
  const [status, setStatus] = useState("loading");

  return (
    <span className={styles.wrapper}>
      {status !== "loaded" && (
        <span className={styles.fallback} aria-hidden="true">
          {symbol.charAt(0).toUpperCase()}
        </span>
      )}
      {status !== "error" && (
        <img
          className={status === "loaded" ? styles.image : styles.hidden}
          src={src}
          alt=""
          width="24"
          height="24"
          loading="lazy"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
        />
      )}
    </span>
  );
}

export default CoinIcon;