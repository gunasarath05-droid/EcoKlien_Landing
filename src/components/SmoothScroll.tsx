"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { registerLenis } from "./scrollLock";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  // Set by the browser's back/forward buttons, whose scroll position should be restored, not reset.
  const fromHistory = useRef(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;
    // Lets pop-ups pause smooth scrolling while they are open (see scrollLock.ts).
    registerLenis(lenis);

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const onPopState = () => {
      fromHistory.current = true;
    };

    // A link to the page you are already on (e.g. "About Us" while on /about) scrolls back to the top.
    const onClick = (e: MouseEvent) => {
      // (Not checking defaultPrevented: Next's <Link> always prevents the default to navigate itself.)
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      const here = window.location;
      if (url.origin !== here.origin || url.pathname !== here.pathname || url.search !== here.search || url.hash) return;
      lenis.scrollTo(0, { force: true });
    };

    window.addEventListener("popstate", onPopState);
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("popstate", onPopState);
      document.removeEventListener("click", onClick);
      lenisRef.current = null;
      registerLenis(null);
      lenis.destroy();
    };
  }, []);

  // A new page opened from a link starts at the top. Back/forward keep the browser's restored
  // position, and links with a #section (e.g. /products/...#configurations) go to that section.
  useEffect(() => {
    if (fromHistory.current) {
      fromHistory.current = false;
      lenisRef.current?.resize();
      return;
    }
    if (window.location.hash) return;
    const toTop = () => {
      lenisRef.current?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    };
    toTop();
    // Once more after the new page has painted, in case a late layout change moved it.
    const id = requestAnimationFrame(toTop);
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return <>{children}</>;
}
