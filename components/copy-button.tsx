"use client";

import { useState } from "react";

export function CopyButton({
  value,
  label,
  copiedLabel = "Copied",
}: {
  value: string;
  label: string;
  copiedLabel?: string;
}) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setMessage(copiedLabel);
    } catch {
      setMessage("Select the text and copy it manually.");
    }
    window.setTimeout(() => setMessage(""), 2200);
  }

  return (
    <span className="copy-control">
      <button type="button" className="btn btn-ghost btn-small" onClick={copy}>
        {message === copiedLabel ? copiedLabel : label}
      </button>
      {message && message !== copiedLabel ? (
        <span className="hint">{message}</span>
      ) : null}
    </span>
  );
}
