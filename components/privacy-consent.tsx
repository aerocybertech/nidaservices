"use client";

import { useId, useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "nida-cookie-consent";

type Consent = {
  decided: boolean;
  functional: boolean;
  analytics: boolean;
  performance: boolean;
  advertisement: boolean;
  uncategorised: boolean;
};

const emptyConsent: Consent = {
  decided: false,
  functional: false,
  analytics: false,
  performance: false,
  advertisement: false,
  uncategorised: false,
};

const allAccepted: Consent = {
  decided: true,
  functional: true,
  analytics: true,
  performance: true,
  advertisement: true,
  uncategorised: true,
};

const allRejected: Consent = {
  decided: true,
  functional: false,
  analytics: false,
  performance: false,
  advertisement: false,
  uncategorised: false,
};

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedConsent: Consent = emptyConsent;
let preferencesOpen = false;

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function parseConsent(raw: string | null): Consent {
  if (!raw) return emptyConsent;
  try {
    const value = JSON.parse(raw) as Partial<Consent>;
    return {
      decided: Boolean(value.decided),
      functional: Boolean(value.functional),
      analytics: Boolean(value.analytics),
      performance: Boolean(value.performance),
      advertisement: Boolean(value.advertisement),
      uncategorised: Boolean(value.uncategorised),
    };
  } catch {
    return emptyConsent;
  }
}

function getConsentSnapshot(): Consent {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedConsent;
  cachedRaw = raw;
  cachedConsent = parseConsent(raw);
  return cachedConsent;
}

function getConsentServerSnapshot(): Consent {
  return emptyConsent;
}

function getReadySnapshot() {
  return true;
}

function getReadyServerSnapshot() {
  return false;
}

function getPrefsSnapshot() {
  return preferencesOpen;
}

function getPrefsServerSnapshot() {
  return false;
}

function saveConsent(consent: Consent) {
  const raw = JSON.stringify(consent);
  window.localStorage.setItem(STORAGE_KEY, raw);
  cachedRaw = raw;
  cachedConsent = consent;
  preferencesOpen = false;
  emit();
}

function openPreferences() {
  preferencesOpen = true;
  emit();
}

function closePreferences() {
  preferencesOpen = false;
  emit();
}

const categories = [
  {
    id: "necessary",
    title: "Necessary",
    locked: true,
    description:
      "Necessary cookies are required to enable the basic features of this site, such as remembering your consent preferences. These cookies do not store any personally identifiable data.",
  },
  {
    id: "functional",
    title: "Functional",
    locked: false,
    description:
      "Functional cookies help perform certain functionalities like sharing the content of the website on social media platforms, collecting feedback, and other third-party features.",
  },
  {
    id: "analytics",
    title: "Analytics",
    locked: false,
    description:
      "Analytical cookies are used to understand how visitors interact with the website. These cookies help provide information on metrics such as the number of visitors, bounce rate, traffic source, etc.",
  },
  {
    id: "performance",
    title: "Performance",
    locked: false,
    description:
      "Performance cookies are used to understand and analyse the key performance indexes of the website which helps in delivering a better user experience for the visitors.",
  },
  {
    id: "advertisement",
    title: "Advertisement",
    locked: false,
    description:
      "Advertisement cookies are used to provide visitors with customised advertisements based on the pages you visited previously and to analyse the effectiveness of the ad campaigns.",
  },
  {
    id: "uncategorised",
    title: "Uncategorised",
    locked: false,
    description:
      "Other uncategorised cookies are those that are being analysed and have not been classified into a category as yet.",
  },
] as const;

function CookieIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.35 2.15c.28 1.18-.18 2.4-1.18 3.08.08.38.12.78.12 1.18 0 2.7-2.18 4.88-4.88 4.88-.42 0-.82-.05-1.2-.15C4.4 12.4 3.18 13.55 2.2 14.05 3.05 18.7 7.1 22.2 12 22.2c5.52 0 10-4.48 10-10 0-5.4-4.28-9.8-9.65-9.99.08-.02.08-.04 0-.06z"
      />
      <circle cx="8.15" cy="4.05" r="1.15" fill="currentColor" />
      <circle cx="5.05" cy="7.55" r="0.95" fill="currentColor" />
      <circle cx="3.15" cy="10.55" r="0.8" fill="currentColor" />
      <circle cx="9.35" cy="13.15" r="1.05" fill="#001746" />
      <circle cx="13.55" cy="11.35" r="0.9" fill="#001746" />
      <circle cx="15.85" cy="15.15" r="1.1" fill="#001746" />
      <circle cx="11.15" cy="16.85" r="0.85" fill="#001746" />
    </svg>
  );
}

export function CookiePreferencesButton() {
  return (
    <button type="button" className="footer-cookie-btn" onClick={openPreferences}>
      <CookieIcon />
      Cookie preferences
    </button>
  );
}

export function PrivacyConsent() {
  const ready = useSyncExternalStore(subscribe, getReadySnapshot, getReadyServerSnapshot);
  const consent = useSyncExternalStore(subscribe, getConsentSnapshot, getConsentServerSnapshot);
  const prefsOpen = useSyncExternalStore(subscribe, getPrefsSnapshot, getPrefsServerSnapshot);
  const [showMore, setShowMore] = useState(false);
  const [openCategory, setOpenCategory] = useState<string | null>("necessary");
  const [draft, setDraft] = useState<Consent | null>(null);
  const titleId = useId();
  const prefsTitleId = useId();
  const activeDraft = draft ?? consent;
  const bannerOpen = ready && !consent.decided && !prefsOpen;

  function startCustomise() {
    setDraft(consent.decided ? consent : emptyConsent);
    openPreferences();
  }

  function acceptAll() {
    saveConsent(allAccepted);
    setDraft(null);
  }

  function rejectAll() {
    saveConsent(allRejected);
    setDraft(null);
  }

  function savePreferences() {
    saveConsent({ ...activeDraft, decided: true });
    setDraft(null);
  }

  function closePanel() {
    closePreferences();
    setDraft(null);
  }

  return (
    <>
      {bannerOpen ? (
        <div className="privacy-banner" role="dialog" aria-modal="false" aria-labelledby={titleId}>
          <button type="button" className="privacy-close" aria-label="Close" onClick={rejectAll}>
            ×
          </button>
          <p className="privacy-title" id={titleId}>
            We value your privacy
          </p>
          <p>
            We use cookies to ensure that we provide you with the best experience on our website, to
            enhance site functionality, and to help us understand how visitors interact with our site.
          </p>
          <p>
            You can choose to accept or reject non-essential cookies. By clicking &quot;Accept
            All&quot;, you agree to the storing of cookies on your device to enhance site navigation,
            analyze site usage, and support our charitable marketing efforts. You can manage your
            cookie preferences anytime by clicking on &quot;Customise&quot;.
          </p>
          <div className="privacy-actions">
            <button type="button" className="btn btn-ghost" onClick={startCustomise}>
              Customise
            </button>
            <button type="button" className="btn btn-primary" onClick={rejectAll}>
              Reject All
            </button>
            <button type="button" className="btn btn-primary" onClick={acceptAll}>
              Accept All Cookies
            </button>
          </div>
        </div>
      ) : null}

      {ready && prefsOpen ? (
        <div className="privacy-overlay">
          <div
            className="privacy-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby={prefsTitleId}
          >
            <button type="button" className="privacy-close" aria-label="Close" onClick={closePanel}>
              ×
            </button>
            <p className="privacy-title" id={prefsTitleId}>
              Customise Consent Preferences
            </p>
            <p>
              We use cookies to help you navigate efficiently and perform certain functions. You will
              find detailed information about all cookies under each consent category below.
            </p>
            <p>
              The cookies that are categorised as &quot;Necessary&quot; are stored on your browser as
              they are essential for enabling the basic functionalities of the site.
              {showMore
                ? " Necessary cookies keep the site working and remember the choices you make in this privacy popup."
                : " ... "}
              <button
                type="button"
                className="privacy-more"
                onClick={() => setShowMore((value) => !value)}
              >
                {showMore ? "Show less" : "Show more"}
              </button>
            </p>
            <div className="privacy-cats">
              {categories.map((category) => {
                const expanded = openCategory === category.id;
                const checked =
                  category.id === "necessary"
                    ? true
                    : activeDraft[category.id as keyof Omit<Consent, "decided">];
                return (
                  <div className="privacy-cat" key={category.id}>
                    <div className="privacy-cat-row">
                      <button
                        type="button"
                        className="privacy-cat-toggle"
                        aria-expanded={expanded}
                        onClick={() => setOpenCategory(expanded ? null : category.id)}
                      >
                        {category.title}
                      </button>
                      {category.locked ? (
                        <span className="privacy-always">Always Active</span>
                      ) : (
                        <label className="privacy-switch">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(event) =>
                              setDraft({
                                ...activeDraft,
                                [category.id]: event.target.checked,
                              })
                            }
                          />
                          <span>{checked ? "On" : "Off"}</span>
                        </label>
                      )}
                    </div>
                    {expanded ? <p>{category.description}</p> : null}
                  </div>
                );
              })}
            </div>
            <div className="privacy-panel-actions">
              <button type="button" className="btn btn-primary" onClick={acceptAll}>
                Accept All Cookies
              </button>
              <button type="button" className="btn privacy-save" onClick={savePreferences}>
                Save My Preferences
              </button>
              <button type="button" className="btn btn-primary" onClick={rejectAll}>
                Reject All
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {ready && consent.decided && !prefsOpen ? (
        <button
          type="button"
          className="privacy-revisit"
          onClick={startCustomise}
          aria-label="Cookie preferences"
          title="Cookie preferences"
        >
          <CookieIcon />
        </button>
      ) : null}
    </>
  );
}
