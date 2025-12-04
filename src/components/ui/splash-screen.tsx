"use client";

import { useSplashContext } from "@/contexts/splash-context";
import { AnimatePresence, motion } from "motion/react";
import React from "react";
import { GradientTracing } from "./gradient-tracing";

interface SplashScreenProps {
  children: React.ReactNode;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ children }) => {
  const { isLoading } = useSplashContext();

  return (
    <>
      {/* Main Content - Always rendered for dock initialization */}
      <div
        className={isLoading ? "opacity-0" : "opacity-100"}
        style={{
          transition: "opacity 0.8s ease-out",
          transform: isLoading ? "scale(0.95)" : "scale(1)",
          filter: isLoading ? "blur(20px)" : "blur(0px)",
          pointerEvents: isLoading ? "none" : "auto",
          // Ensure transforms don't affect fixed positioned children
          isolation: "isolate",
        }}
      >
        <div style={{ transform: "translateZ(0)" }}>{children}</div>
      </div>

      {/* Splash Overlay */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[9999] bg-background flex items-center justify-center"
          >
            <GradientTracing
              width={200}
              height={200}
              path="M100,0 L75,75 L125,75 L50,200 L100,100 L50,100 L100,0"
              gradientColors={["#004FE5", "#0066FF", "#3399FF"]}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
