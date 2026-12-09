import { useState } from "react";
import styles from "./CoinIcon.module.css";

// coin-images.coingecko.com times out on networks where the site itself
// still loads. The same files are available from assets.coingecko.com.
const BLOCKED_IMAGE_HOST = "coin-images.coingecko.com";
const IMAGE_MIRROR_HOST = "assets.coingecko.com";

function coinIconSources(src, symbol) {
  const sources = [];

  if (src) {
    try {
      const url = new URL(src);
      if (url.hostname === BLOCKED_IMAGE_HOST) {
        url.hostname = IMAGE_MIRROR_HOST;
      }
      sources.push(url.toString());
    } catch {
      sources.push(src);
    }
  }

  if (symbol) {
    sources.push(
      `https://assets.coincap.io/assets/icons/${encodeURIComponent(symbol.toLowerCase())}@2x.png`
    );
  }

  return sources;
}

function sourceKey(src, symbol) {
  if (!src) return symbol ?? "";
  try {
    return `${new URL(src).pathname}|${symbol ?? ""}`;
  } catch {
    return `${src}|${symbol ?? ""}`;
  }
}

function CoinIcon({ src, symbol }) {
  const sources = coinIconSources(src, symbol);
  return (
    <CoinIconImage
      key={sourceKey(sources[0], symbol)}
      sources={sources}
      symbol={symbol}
    />
  );
}

function CoinIconImage({ sources, symbol }) {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const current = sources[index];
  const initial = symbol?.charAt(0).toUpperCase() || "?";

  return (
    <span className={styles.wrapper}>
      {!loaded && (
        <span className={styles.fallback} aria-hidden="true">
          {initial}
        </span>
      )}
      {current && (
        <img
          key={current}
          className={loaded ? styles.image : styles.hidden}
          src={current}
          alt=""
          width="24"
          height="24"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => {
            setLoaded(false);
            setIndex((value) => value + 1);
          }}
        />
      )}
    </span>
  );
}

export default CoinIcon;
