"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";

const LENIS_OPTIONS = {
  lerp: 0.1,
  duration: 1.5,
  smoothWheel: true,
  stopInertiaOnNavigate: true,
};

export default function LenisScroller() {
  const lenisRef = useRef(null);
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (window.location.hash) return;

    lenisRef.current?.lenis?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return <ReactLenis ref={lenisRef} root options={LENIS_OPTIONS} />;
}
