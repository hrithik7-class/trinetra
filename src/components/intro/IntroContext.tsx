"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type IntroState = { done: boolean; skipped: boolean; finish: (skipped?: boolean) => void };

const IntroContext = createContext<IntroState>({ done: true, skipped: false, finish: () => {} });

/**
 * Tracks whether the opening logo animation has finished.
 * `skipped` = the visitor has seen it before, so it never played (the navbar logo then appears without flying in).
 */
export function IntroProvider({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const finish = (skip = false) => {
    setSkipped(skip);
    setDone(true);
  };
  return <IntroContext.Provider value={{ done, skipped, finish }}>{children}</IntroContext.Provider>;
}

export const useIntro = () => useContext(IntroContext);
