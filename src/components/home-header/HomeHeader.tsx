import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/provider";
import { translation } from "../../locale/languages";
import "./HomeHeader.css";
import { getDailyGreeting } from "../../static/dailyGreetings";

export default function HomeHeader({ time }: { time: Date }) {
  const { locale, showSearchBar } = useContext(AppContext);
  const t = translation[locale] || translation.en;
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => { window.removeEventListener("online", update); window.removeEventListener("offline", update); };
  }, []);
  const greeting = getDailyGreeting(time);
  const openSettings = (tab?: string) => window.dispatchEvent(new CustomEvent("openHeaderSettings", { detail: tab }));
  return (
    <header className="home-header">
      <div className="home-header-greeting" title={greeting}>
        <span className="home-header-salutation">{greeting}</span>
      </div>
      <div className="home-header-controls">
        <span className={online ? "connection-status" : "connection-status offline"} role="img" aria-label={online ? t.connection_online : t.connection_offline} title={online ? t.connection_online : t.connection_offline}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9a14 14 0 0 1 18 0M6 12a9 9 0 0 1 12 0M9 15a4 4 0 0 1 6 0"/><circle cx="12" cy="19" r="1" fill="currentColor" stroke="none"/>{!online && <path d="m3 3 18 18"/>}</svg>
        </span>
        {showSearchBar && <button aria-label={t.search} title={t.search} onClick={() => document.getElementById("search-web")?.focus()}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg></button>}
        <button aria-label={t.google_account} title={t.google_account} onClick={() => openSettings("account")}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="9" r="3"/><path d="M5.5 18c1-5 12-5 13 0"/></svg></button>
        <button aria-label={t.settings} title={t.settings} onClick={() => openSettings()}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="6" rx="3"/><rect x="4" y="14" width="16" height="6" rx="3"/><circle cx="8" cy="7" r="1" fill="currentColor"/><circle cx="16" cy="17" r="1" fill="currentColor"/></svg></button>
        <time dateTime={time.toISOString()}>{time.toLocaleDateString(locale, { weekday: "short", month: "short", day: "numeric" })} {time.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" })}</time>
      </div>
    </header>
  );
}
