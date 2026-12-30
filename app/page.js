'use client';

import { useCallback, useSyncExternalStore } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Services from "./components/Services";
import Works from "./components/Works";

const THEME_EVENT = "theme-change";

const subscribeToTheme = (callback) => {
  window.addEventListener(THEME_EVENT, callback);
  return () => window.removeEventListener(THEME_EVENT, callback);
};

const getThemeSnapshot = () => document.documentElement.classList.contains("dark");
const getServerThemeSnapshot = () => false;

export default function Home() {
  const isDarkMode = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const setIsDarkMode = useCallback((nextOrUpdater) => {
    const next =
      typeof nextOrUpdater === "function"
        ? nextOrUpdater(getThemeSnapshot())
        : nextOrUpdater;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch (e) {
      // Storage may be unavailable in private browsing.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  return (
    <>
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <main>
        <Header />
        <About />
        <Services />
        <Works />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
