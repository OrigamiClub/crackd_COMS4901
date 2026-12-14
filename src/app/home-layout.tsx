"use client";

import { useState } from "react";
import { PANEL_COOKIE } from "@/lib/panel-cookie";

// The home page's frame: a top bar across the window, then the feed. The
// side panel (recent likes, humor match) is closed by default so the jokes
// get the room. Its toggle sits at the start of the feed's filter row, next
// to where the panel opens: to the left of the feed on wide screens, above
// it on narrow ones. Without a panel (visitors) the toggle is hidden.
export default function HomeLayout({
  brand,
  actions,
  toolbar,
  panel,
  hasNew = false,
  initialOpen = false,
  children,
}: {
  brand: React.ReactNode;
  actions: React.ReactNode;
  toolbar?: React.ReactNode;
  panel?: React.ReactNode;
  hasNew?: boolean;
  initialOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(initialOpen);

  function toggle() {
    const next = !open;
    setOpen(next);
    document.cookie = `${PANEL_COOKIE}=${next ? "open" : "closed"}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <main className="flex flex-1 flex-col">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 px-6 py-4 lg:px-8 dark:border-white/15">
        {brand}
        <div className="flex items-center gap-3">
          {actions}
        </div>
      </header>
      <div className="flex flex-1 flex-col lg:flex-row">
        {panel && open && (
          <aside
            id="home-panel"
            className="flex flex-col gap-6 border-b border-black/10 bg-foreground/5 p-6 lg:sticky lg:top-0 lg:h-dvh lg:w-80 lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-b-0 dark:border-white/15"
          >
            {panel}
          </aside>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-6 p-6 lg:p-8">
          {(panel || toolbar) && (
            <div className="flex flex-wrap items-center gap-3">
              {panel && (
                <button
                  type="button"
                  onClick={toggle}
                  aria-expanded={open}
                  aria-controls="home-panel"
                  className="btn-outline relative"
                >
                  {open ? "Hide likes & match" : "Likes & match"}
                  {hasNew && !open && (
                    <span
                      aria-label="new likes"
                      className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-plum motion-safe:animate-pulse"
                    />
                  )}
                </button>
              )}
              {toolbar}
            </div>
          )}
          {children}
        </div>
      </div>
    </main>
  );
}
