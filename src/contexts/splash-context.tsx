"use client";

import { createContext, useContext } from "react";

interface SplashContextType {
  isLoading: boolean;
}

export const SplashContext = createContext<SplashContextType>({
  isLoading: false,
});

export const useSplashContext = () => useContext(SplashContext);
