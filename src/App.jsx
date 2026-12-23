import { useEffect } from "react";
import { useRoute } from "./hooks/useRoute";
import { useTheme } from "./hooks/useTheme";
import WelcomePage from "./pages/WelcomePage";
import MarketPage from "./pages/MarketPage";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { route, navigate } = useRoute();

  useEffect(() => {
    document.title =
      route === "/market" ? "Рынок — Crypto Watchlist" : "Crypto Watchlist";
  }, [route]);

  if (route === "/market") {
    return (
      <MarketPage
        theme={theme}
        onToggleTheme={toggleTheme}
        onBack={() => navigate("/")}
      />
    );
  }

  return (
    <WelcomePage
      theme={theme}
      onToggleTheme={toggleTheme}
      onOpenMarket={() => navigate("/market")}
    />
  );
}
