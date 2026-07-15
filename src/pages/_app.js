import "@/styles/globals.scss";
import { useEffect } from "react";

export default function App({ Component, pageProps }) {
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    const theme = savedTheme || "dark";

    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);

    if (!savedTheme) {
      localStorage.setItem("theme", "dark");
    }
  }, []);

  return <Component {...pageProps} />;
}