"use client";

import { SplashContext } from "@/contexts/splash-context";
import React, { useEffect, useState } from "react";

interface AppWrapperProps {
  children: React.ReactNode;
  splashDuration?: number;
}

export const AppWrapper: React.FC<AppWrapperProps> = ({
  children,
  splashDuration = 3000,
}) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, splashDuration);

    return () => clearTimeout(timer);
  }, [splashDuration]);

  return (
    <SplashContext.Provider value={{ isLoading }}>
      {children}
    </SplashContext.Provider>
  );
};
