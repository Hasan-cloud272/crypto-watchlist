import { useCallback, useEffect, useState } from "react";

const ROUTES = new Set(["/", "/market"]);

function readRoute() {
  return ROUTES.has(window.location.pathname) ? window.location.pathname : "/";
}

export function useRoute() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const syncRoute = () => setRoute(readRoute());
    window.addEventListener("popstate", syncRoute);
    return () => window.removeEventListener("popstate", syncRoute);
  }, []);

  const navigate = useCallback((path) => {
    const next = ROUTES.has(path) ? path : "/";
    if (window.location.pathname !== next) {
      window.history.pushState({}, "", next);
    }
    setRoute(next);
  }, []);

  return { route, navigate };
}
