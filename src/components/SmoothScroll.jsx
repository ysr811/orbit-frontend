"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";

function subscribeDesktop(callback) {
  const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

const LenisScroller = dynamic(() => import("@/components/LenisScroller"), {
  ssr: false,
});

export default function SmoothScroll({ children }) {
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    () => false
  );

  return (
    <>
      {isDesktop && <LenisScroller />}
      {children}
    </>
  );
}
