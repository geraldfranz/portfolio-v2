import { useEffect, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { flushSync } from "react-dom";

import Logo from "@/components/Logo";
import Sidebar from "@/components/navigation/Sidebar";
import type { Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => unknown;
};

function AppLayout({ children }: { children: (theme: Theme) => ReactNode }) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() =>
    localStorage.getItem("theme") === "light" ? "light" : "dark",
  );

  function handleThemeChange(
    nextTheme: Theme,
    origin: { x: number; y: number },
  ) {
    if (nextTheme === theme) return;

    const root = document.documentElement;
    const radius = Math.hypot(
      Math.max(origin.x, window.innerWidth - origin.x),
      Math.max(origin.y, window.innerHeight - origin.y),
    );

    root.style.setProperty("--theme-transition-x", `${origin.x}px`);
    root.style.setProperty("--theme-transition-y", `${origin.y}px`);
    root.style.setProperty("--theme-transition-radius", `${radius}px`);

    const doc = document as ViewTransitionDocument;

    if (!doc.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    doc.startViewTransition(() => {
      flushSync(() => setTheme(nextTheme));
      root.dataset.theme = nextTheme;
    });
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  // The sections don't exist yet when the browser first looks for the #hash.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const sidebar = (
    <Sidebar
      onNavigate={() => setOpen(false)}
      theme={theme}
      onThemeChange={handleThemeChange}
    />
  );

  return (
    <div className="min-h-screen lg:flex">
      {/* Desktop sidebar */}
      <aside className="z-10 hidden border-r border-foreground/10 bg-gradient-to-b from-background/90 to-background/60 px-4 py-8 backdrop-blur-xl dark:from-foreground/[0.05] dark:to-background/40 lg:sticky lg:top-0 lg:block lg:h-screen lg:w-60 lg:shrink-0 lg:overflow-y-auto">
        {sidebar}
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-foreground/10 bg-background/70 px-4 py-3 backdrop-blur-xl lg:hidden">
        <a href="#about">
          <Logo />
        </a>
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-foreground/10"
        >
          <Menu size={20} />
        </button>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden",
          !open && "pointer-events-none",
        )}
        inert={!open}
      >
        <button
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300 dark:bg-black/70",
            open ? "opacity-100" : "opacity-0",
          )}
        />
        <aside
          className={cn(
            "absolute inset-y-0 left-0 w-64 max-w-[85%] overflow-y-auto border-r border-foreground/10 bg-gradient-to-b from-panel-top to-panel-bottom px-4 py-8 transition-transform duration-300",
            open ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="absolute right-4 top-4 opacity-60"
          >
            <X size={18} />
          </button>
          {sidebar}
        </aside>
      </div>

      {/* Content */}
      <main className="relative z-10 min-h-screen min-w-0 flex-1 px-6 py-10 sm:px-10 lg:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-[length:16px_16px] text-foreground/10 [mask-image:radial-gradient(ellipse_at_center,transparent_55%,white_100%)] lg:left-60"
        />
        <div className="relative mx-auto w-full max-w-5xl">
          {children(theme)}
        </div>
      </main>
    </div>
  );
}

export default AppLayout;
