"use client";

export default function ThemeButton() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  }
  return <button onClick={toggle} aria-label="Light / Dark" title="Light / Dark">◐</button>;
}
