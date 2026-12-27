"use client";

import { useSyncExternalStore, type ReactNode } from "react";

type Tab = { id: string; label: string; content: ReactNode };

const EVENT = "tabchange";

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(EVENT, callback);
  };
}

const getTabParam = () => new URLSearchParams(window.location.search).get("tab");

/**
 * Tabs whose state lives in the address (?tab=...), so each tab can be linked
 * to directly. The first tab is the default and has the clean address.
 */
export default function Tabs({
  tabs,
  tone = "light",
}: {
  tabs: Tab[];
  tone?: "light" | "dark";
}) {
  const param = useSyncExternalStore(subscribe, getTabParam, () => null);
  const active = tabs.find((tab) => tab.id === param) ?? tabs[0];

  function select(tab: Tab) {
    const url = new URL(window.location.href);
    if (tab.id === tabs[0].id) url.searchParams.delete("tab");
    else url.searchParams.set("tab", tab.id);
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(EVENT));
  }

  const dark = tone === "dark";

  return (
    <div>
      <div
        role="tablist"
        className={`flex gap-2 border-b sm:gap-8 ${dark ? "border-neutral-700" : "border-neutral-300"}`}
      >
        {tabs.map((tab) => {
          const selected = tab.id === active.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              onClick={() => select(tab)}
              className={`-mb-px border-b-[3px] px-1 pb-4 pt-2 text-base font-semibold transition-colors sm:text-lg ${
                selected
                  ? `border-brand ${dark ? "text-white" : "text-black"}`
                  : `border-transparent ${
                      dark
                        ? "text-neutral-300 hover:text-white"
                        : "text-neutral-600 hover:text-black"
                    }`
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          hidden={tab.id !== active.id}
          className="pt-14 md:pt-20"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
