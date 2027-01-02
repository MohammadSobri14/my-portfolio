"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const MusicPlayer = dynamic(() => import("./MusicPlayer"), {
  ssr: false,
});

/**
 * Defers downloading and hydrating the interactive MusicPlayer (+ ElasticSlider & Hugeicons)
 * until the browser is idle after initial paint so LCP, FCP, and TBT remain untouched.
 */
export default function MusicDockMount() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const mount = () => setReady(true);

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(mount, { timeout: 900 });
    } else {
      timerId = setTimeout(mount, 250);
    }

    return () => {
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
    };
  }, []);

  if (!ready) return null;
  return <MusicPlayer />;
}
