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
          transitionDelay: isLoading ? "0s" : "0s", // Wait for curtains to be mostly clear
          transform: isLoading ? "scale(0.95)" : "scale(1)",
          // filter: blur removed for performance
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
          <div className="fixed inset-0 z-[9999] pointer-events-none flex items-center justify-center">
             {/* Left Curtain */}
             <motion.div 
               key="left-curtain"
               initial={{ x: 0 }}
               exit={{ x: "-100%" }}
               transition={{ duration: 1.5, ease: [0.83, 0, 0.17, 1] }} // Smooth, long cinematic ease
               className="absolute left-0 top-0 bottom-0 w-1/2 bg-background will-change-transform"
             />
             
             {/* Right Curtain */}
             <motion.div 
               key="right-curtain"
               initial={{ x: 0 }}
               exit={{ x: "100%" }}
               transition={{ duration: 1.5, ease: [0.83, 0, 0.17, 1] }}
               className="absolute right-0 top-0 bottom-0 w-1/2 bg-background will-change-transform"
             />

            {/* Gradient Tracing Container - Fades out independently */}
             <motion.div
                key="tracing-content"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
             >
                <GradientTracing
                  width={200}
                  height={200}
                  path="M100,0 L75,75 L125,75 L50,200 L100,100 L50,100 L100,0"
                  gradientColors={["#004FE5", "#0066FF", "#3399FF"]}
                />
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
