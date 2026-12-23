try {
  var saved = localStorage.getItem("theme");
  var parsed = saved ? JSON.parse(saved) : null;
  var theme =
    parsed === "dark" || parsed === "light"
      ? parsed
      : window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  document.documentElement.dataset.theme = theme;
} catch {
  document.documentElement.dataset.theme = "light";
}
