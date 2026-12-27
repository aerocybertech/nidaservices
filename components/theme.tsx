"use client";

import {
  createContext,
  useContext,
  useLayoutEffect,
  useSyncExternalStore,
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
const publicTheme: ThemeId = "nida";

export function isTheme(value: string | null): value is ThemeId {
  return value === "nida" || value === "crimson" || value === "charter" || value === "harbour";
}

function subscribe() {
  return () => {};
}

function getSnapshot(): ThemeId {
  return publicTheme;
}

function getServerSnapshot(): ThemeId {
  return publicTheme;
}

function lockPublicTheme() {
  document.documentElement.dataset.theme = publicTheme;
  const url = new URL(window.location.href);
  if (!url.searchParams.has("theme")) return;
  url.searchParams.delete("theme");
  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState(window.history.state, "", nextUrl);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useLayoutEffect(() => {
    lockPublicTheme();
  }, []);

  const setTheme = (_next: ThemeId) => {
    lockPublicTheme();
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
  const { theme } = useTheme();
  const current = themes.find((item) => item.id === theme) ?? themes[0];

  return (
    <div className="theme-switch-block" hidden>
      <div className="theme-switch" role="group" aria-label="Website theme">
        {themes.map((item) => (
          <span key={item.id} className="theme-choice">
            <span className="dot" data-dot={item.id} aria-hidden="true" />
            {item.name}
          </span>
        ))}
      </div>
      <p className="theme-blurb">{current.blurb}</p>
    </div>
  );
}
