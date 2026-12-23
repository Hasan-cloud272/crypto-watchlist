import { useState } from "react";
import styles from "./CoinIcon.module.css";

// coin-images.coingecko.com times out on networks where the site itself
// still loads. The same files are available from assets.coingecko.com.
const BLOCKED_IMAGE_HOST = "coin-images.coingecko.com";
const IMAGE_MIRROR_HOST = "assets.coingecko.com";

function coinIconSources(src, symbol) {
  const sources = [];

  if (src && isAllowedImageUrl(src)) {
    const url = new URL(src);
    if (url.hostname === BLOCKED_IMAGE_HOST) {
      url.hostname = IMAGE_MIRROR_HOST;
    }
    sources.push(url.toString());
  }

  if (symbol && SAFE_SYMBOL.test(symbol)) {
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

const ALLOWED_IMAGE_HOSTS = new Set([
  "assets.coingecko.com",
  "coin-images.coingecko.com",
  "assets.coincap.io",
]);

const SAFE_SYMBOL = /^[a-z0-9._-]{1,20}$/i;

function isAllowedImageUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && ALLOWED_IMAGE_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}

function CoinIcon({ src, symbol, eager = false }) {
  const sources = coinIconSources(src, symbol);
  return (
    <CoinIconImage
      key={sourceKey(sources[0], symbol)}
      sources={sources}
      symbol={symbol}
      eager={eager}
    />
  );
}

function CoinIconImage({ sources, symbol, eager }) {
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
          loading={eager ? "eager" : "lazy"}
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
