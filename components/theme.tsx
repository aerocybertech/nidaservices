"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useLayoutEffect,
  useSyncExternalStore,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";

export const themes = [
  {
    id: "nida",
    name: "Nida",
    blurb:
      "Nida: the charity’s navy and silver, with a full-bleed photograph.",
  },
  {
    id: "crimson",
    name: "Crimson",
    blurb:
      "Crimson: a warm, campaign-led look in the spirit of Save the Children.",
  },
  {
    id: "charter",
    name: "Charter",
    blurb:
      "Charter: a stark, trusted look in the spirit of the British Red Cross.",
  },
  {
    id: "harbour",
    name: "Harbour",
    blurb: "Harbour: a calm, communal look in the spirit of CARE.",
  },
] as const;

export type ThemeId = (typeof themes)[number]["id"];

type ThemeContextValue = {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function isTheme(value: string | null): value is ThemeId {
  return value === "nida" || value === "crimson" || value === "charter" || value === "harbour";
}

function themeFromSearch(search: string): ThemeId | null {
  const value = new URLSearchParams(search).get("theme");
  return isTheme(value) ? value : null;
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("nida-theme", onStoreChange);
  window.addEventListener("popstate", onStoreChange);
  return () => {
    window.removeEventListener("nida-theme", onStoreChange);
    window.removeEventListener("popstate", onStoreChange);
  };
}

function getSnapshot(): ThemeId {
  const fromUrl = themeFromSearch(window.location.search);
  if (fromUrl) return fromUrl;
  try {
    const stored = window.localStorage.getItem("nida-theme");
    if (isTheme(stored)) return stored;
  } catch {
    // Storage can be blocked. Fall through to the attribute.
  }
  const value = document.documentElement.dataset.theme ?? null;
  return isTheme(value) ? value : "crimson";
}

function getServerSnapshot(): ThemeId {
  return "crimson";
}

function writeTheme(next: ThemeId) {
  const url = new URL(window.location.href);
  url.searchParams.set("theme", next);
  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== nextUrl) {
    window.history.replaceState(window.history.state, "", nextUrl);
  }
  document.documentElement.dataset.theme = next;
  try {
    window.localStorage.setItem("nida-theme", next);
  } catch {
    // Ignore blocked storage. The URL still carries the theme.
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const router = useRouter();

  useLayoutEffect(() => {
    writeTheme(getSnapshot());
  }, []);

  useLayoutEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor || anchor.classList.contains("theme-choice")) return;
      if (anchor.hasAttribute("download")) return;
      if (anchor.target && anchor.target !== "_self") return;
      const raw = anchor.getAttribute("href");
      if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("tel:")) return;
      const url = new URL(anchor.href);
      if (url.origin !== window.location.origin) return;
      if (url.searchParams.get("theme") === theme) return;
      url.searchParams.set("theme", theme);
      event.preventDefault();
      router.push(`${url.pathname}${url.search}${url.hash}`);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router, theme]);

  const setTheme = (next: ThemeId) => {
    writeTheme(next);
    window.dispatchEvent(new Event("nida-theme"));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used within ThemeProvider");
  return value;
}

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const current = themes.find((item) => item.id === theme) ?? themes[0];

  return (
    <div className="theme-switch-block">
      <div className="theme-switch" role="group" aria-label="Website theme">
        {themes.map((item) => (
          <a
            key={item.id}
            className="theme-choice"
            href={`?theme=${item.id}`}
            aria-pressed={theme === item.id}
            onClick={(event: ReactMouseEvent<HTMLAnchorElement>) => {
              event.preventDefault();
              setTheme(item.id);
            }}
          >
            <span className="dot" data-dot={item.id} aria-hidden="true" />
            {item.name}
          </a>
        ))}
      </div>
      <p className="theme-blurb" aria-live="polite">
        {current.blurb}
      </p>
    </div>
  );
}
