"use client";

import { useEffect } from "react";
import { STATIC_LIBS } from "@/lib/static-scripts";

/*
 * Runs a synced static page's scripts (inline + shared libs) in their original
 * order once the markup is in the DOM, and sets the <body> attributes the static
 * CSS keys off (data-screen-label, body classes). Document/window listeners the
 * scripts add are removed again when the page unmounts.
 */
export default function StaticBehaviors({ label, bodyClass, scripts }) {
  useEffect(() => {
    const body = document.body;
    const prevLabel = body.getAttribute("data-screen-label");
    if (label) body.setAttribute("data-screen-label", label);
    const addedClasses = (bodyClass || "").split(/\s+/).filter((c) => c && !body.classList.contains(c));
    addedClasses.forEach((c) => body.classList.add(c));

    const ac = new AbortController();
    const docAdd = document.addEventListener;
    const winAdd = window.addEventListener;
    const withSignal = (orig) =>
      function (type, fn, opts) {
        const o = opts && typeof opts === "object" ? { ...opts, signal: ac.signal } : { capture: !!opts, signal: ac.signal };
        return orig.call(this, type, fn, o);
      };
    document.addEventListener = withSignal(docAdd);
    window.addEventListener = withSignal(winAdd);
    try {
      for (const s of scripts) {
        const code = s.lib ? STATIC_LIBS[s.lib] : s.code;
        if (!code) continue;
        try {
          new Function(code)();
        } catch (err) {
          console.error(`[static page] script ${s.lib || "(inline)"} failed:`, err);
        }
      }
    } finally {
      document.addEventListener = docAdd;
      window.addEventListener = winAdd;
    }

    return () => {
      ac.abort();
      if (label) {
        if (prevLabel === null) body.removeAttribute("data-screen-label");
        else body.setAttribute("data-screen-label", prevLabel);
      }
      addedClasses.forEach((c) => body.classList.remove(c));
      body.style.overflow = "";
    };
  }, [label, bodyClass, scripts]);

  return null;
}
