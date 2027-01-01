"use client";

import { useEffect, useRef, useState } from "react";

/** The email address in plain sight, with a button that copies it. Where the browser blocks copying,
 *  the button selects the address instead, ready for a manual copy. */
export function CopyEmail({ email }: { email: string }) {
  const address = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState<"" | "Copied" | "Selected">("");

  useEffect(() => {
    if (!done) return;
    const timer = setTimeout(() => setDone(""), 2000);
    return () => clearTimeout(timer);
  }, [done]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setDone("Copied");
    } catch {
      if (address.current) getSelection()?.selectAllChildren(address.current);
      setDone("Selected");
    }
  }

  return (
    <p className="copy-email">
      <span ref={address}>{email}</span>
      <button type="button" className="copy-email__button" onClick={copy} aria-label="Copy email address">
        {done || "Copy"}
      </button>
      <span className="sr-only" role="status">{done && `Email address ${done.toLowerCase()}`}</span>
    </p>
  );
}
