"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => undefined;

/** false בזמן רינדור השרת ובמעבר הראשון בדפדפן, true אחרי ההידרציה. מאפשר לקרוא localStorage בלי אפקטים. */
export function useMounted(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
