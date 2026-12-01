"use client";
import { UiText } from "@/i18n/client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Link } from "@/i18n/client";
import { track } from "@/lib/analytics";
export function Preferences() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    const notice = document.querySelector<HTMLElement>(".translation-notice");
    if (!header) return;
    const update = () => {
      const bottom = (notice ?? header).getBoundingClientRect().bottom + window.scrollY;
      document.documentElement.style.setProperty("--landing-header-end", `${bottom}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    if (notice) observer.observe(notice);
    return () => observer.disconnect();
  }, []);
  return (
    <button
      className="theme-toggle"
      aria-pressed={dark}
      onClick={() => {
        setDark(!dark);
        document.documentElement.dataset.theme = dark ? "light" : "dark";
      }}
    >
      {" "}
      {dark ? "LIGHT" : "DARK"}{" "}
    </button>
  );
}
export function BrowseCTA() {
  const path = usePathname().replace(/^\/(en|hi|bn|ml)(?=\/|$)/, "") || "/";
  useEffect(() => {
    track("pageview");
    const onFocus = (event: FocusEvent) => {
      const target = event.target;
      const bar = document.querySelector<HTMLElement>(".mobile-cta, .studio-mobile-toolbar");
      if (
        !(target instanceof HTMLElement) ||
        !bar ||
        getComputedStyle(bar).display === "none" ||
        bar.contains(target)
      )
        return;
      const overlap = target.getBoundingClientRect().bottom - bar.getBoundingClientRect().top + 12;
      if (overlap > 0) window.scrollBy({ top: overlap, behavior: "instant" });
    };
    document.addEventListener("focusin", onFocus);
    return () => document.removeEventListener("focusin", onFocus);
  }, [path]);
  const browse =
    path === "/" ||
    [
      "/collection",
      "/categories",
      "/category/",
      "/discover",
      "/poster/",
      "/artists",
      "/artist/",
      "/themes",
      "/theme/",
      "/community",
    ].some((p) => path.startsWith(p));
  return browse ? (
    <aside className="mobile-cta">
      <Link href="/workshop" prefetch={false}>
        <UiText id={"OPEN WORKSHOP"} />
      </Link>
    </aside>
  ) : null;
}
