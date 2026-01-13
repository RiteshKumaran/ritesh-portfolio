"use client";

import {
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import * as React from "react";
import { useRef } from "react";

import clsx from "clsx";
import { twMerge } from "tailwind-merge";

import { useSplashContext } from "@/contexts/splash-context";
import Link from "next/link";
import { AnimatedThemeToggler } from "./animated-theme-toggler";
import { Separator } from "./separator";

const cn = (...args: (string | undefined | null | false)[]) =>
  twMerge(clsx(args));

export interface AnimatedDockProps {
  className?: string;
  items: DockItemData[];
}

export interface DockItemData {
  link: string;
  Icon: React.ReactNode;
  target?: string;
}

export const AnimatedDock = ({ className, items }: AnimatedDockProps) => {
  const mouseX = useMotionValue(Infinity);
  const lastMouseX = useRef(Infinity);
  const dockRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = React.useState(false);
  const { isLoading } = useSplashContext();

  // Check if device supports hover (desktop/larger screens)
  React.useEffect(() => {
    const checkIsDesktop = () => {
      const hasHover = window.matchMedia("(hover: hover)").matches;
      const isLargeScreen = window.matchMedia("(min-width: 1024px)").matches;
      setIsDesktop(hasHover && isLargeScreen);
    };

    checkIsDesktop();
    window.addEventListener("resize", checkIsDesktop);

    return () => window.removeEventListener("resize", checkIsDesktop);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDesktop) return;
    const newMouseX = e.pageX;
    lastMouseX.current = newMouseX;
    mouseX.set(newMouseX);
  };

  const handleMouseLeave = () => {
    if (!isDesktop) return;
    mouseX.set(Infinity);
    lastMouseX.current = Infinity;
  };

  const handleGlobalMouseMove = React.useCallback(
    (e: MouseEvent) => {
      if (!isDesktop || !dockRef.current) return;

      const dockRect = dockRef.current.getBoundingClientRect();
      const isOverDock =
        e.clientX >= dockRect.left &&
        e.clientX <= dockRect.right &&
        e.clientY >= dockRect.top &&
        e.clientY <= dockRect.bottom;

      if (isOverDock) {
        mouseX.set(e.pageX);
        lastMouseX.current = e.pageX;
      }
    },
    [isDesktop, mouseX]
  );

  React.useEffect(() => {
    if (isDesktop) {
      document.addEventListener("mousemove", handleGlobalMouseMove);
      return () =>
        document.removeEventListener("mousemove", handleGlobalMouseMove);
    }
  }, [isDesktop, handleGlobalMouseMove]);

  return (
    <motion.div
      ref={dockRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 100 }}
      animate={{
        opacity: isLoading ? 0 : 1,
        y: isLoading ? 100 : 0,
      }}
      transition={{
        duration: 0.5,
        ease: "easeOut",
        delay: isLoading ? 0 : 0.3,
      }}
      className={cn(
        "fixed cursor-custom bottom-4 z-[10001] left-1/2 transform -translate-x-1/2 justify-center flex h-[75px] lg:h-16 items-end gap-4 rounded-2xl bg-secondary border border-primary/10 shadow-md px-4 pb-3",
        className
      )}
      style={{
        pointerEvents: isLoading ? "none" : "auto",
      }}
    >
      {items.map((item, index) => (
        <DockItem key={index} mouseX={mouseX} isDesktop={isDesktop}>
          <Link
            href={item.link}
            target={item.target}
            className="grow flex items-center justify-center w-full h-full text-primary-foreground cursor-custom"
          >
            {item.Icon}
          </Link>
        </DockItem>
      ))}

      <Separator orientation="vertical" className="py-2 h-full" />

      {/* Mode Toggle integrated as a dock item */}
      <DockItem mouseX={mouseX} isDesktop={isDesktop}>
        <AnimatedThemeToggler className="dark:text-accent-foreground text-white" />
      </DockItem>
    </motion.div>
  );
};

interface DockItemProps {
  mouseX: MotionValue<number>;
  children: React.ReactNode;
  isDesktop: boolean;
}

export const DockItem = ({ mouseX, children, isDesktop }: DockItemProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // Only apply hover effects on desktop
  const widthSync = useTransform(
    distance,
    [-150, 0, 150],
    isDesktop ? [40, 80, 40] : [50, 50, 50]
  );
  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const iconScale = useTransform(
    width,
    [40, 80],
    isDesktop ? [1, 1.5] : [1, 1]
  );
  const iconSpring = useSpring(iconScale, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  return (
    <>
      <motion.div
        ref={ref}
        style={{ width }}
        className="aspect-square w-10 rounded-full bg-primary text-secondary-foreground flex items-center justify-center"
      >
        <motion.div
          style={{ scale: iconSpring }}
          className="flex items-center justify-center w-full h-full grow"
        >
          {children}
        </motion.div>
      </motion.div>
    </>
  );
};
