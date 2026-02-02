"use client";

import clsx from "clsx";
import { motion, MotionStyle } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const items = [
  { src: "/hero/scope.svg", label: "telescope.png", className: "md:w-[350px]" },
  {
    src: "/hero/machine.svg",
    label: "fav-machine.png",
    className: "md:w-[350px]",
  },
  { src: "/hero/racquet.svg", label: "racquet.png", className: "md:w-[280px]" },
  { src: "/hero/perfume.svg", label: "perfume.png", className: "md:w-[180px]" },
];

const initialPositions = [
  { top: "10%", rotate: -10 },
  { top: "10%", right: "0%", rotate: 10 },
  { bottom: "10%", left: "0%", rotate: 15 },
  { bottom: "5%", right: "0%", rotate: -5 },
];

const mobilePositions = [
  { top: "-2%", left: "-5%", rotate: -15 }, // Top Left (Scope)
  { top: "-2%", right: "-5%", rotate: 15 }, // Top Right (Machine)
  { bottom: "-5%", left: "-5%", rotate: 15 }, // Bottom Left (Racquet)
  { bottom: "-5%", right: "-5%", rotate: -15 }, // Bottom Right (Perfume)
];

import { useEffect, useState } from "react";
import { CloudBackground } from "./CloudBackground";

import { DATA } from "@/data/resume";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () =>
      setIsMobile(window.matchMedia("(max-width: 768px)").matches);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-dvh w-screen overflow-hidden"
    >
      <CloudBackground />

      {/* Central Fixed Profile Element */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
        {/* Profile & Badges Container */}
        <div className="relative pointer-events-auto scale-75 md:scale-100 transition-transform duration-300">
          {/* Profile Picture */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-8 border-white overflow-hidden shadow-2xl"
          >
            <Image
              src="/hero/profile-pic.png"
              alt="Ritesh"
              fill
              className="object-cover"
              priority
              quality={100}
            />
          </motion.div>

          {/* Floating Badges */}

          {/* Hello Badge */}
          <motion.div
            initial={{ opacity: 0, x: 20, rotate: 10 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="absolute -top-4 -right-12 bg-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 scale-75 md:scale-100 origin-bottom-left"
          >
            <span className="text-2xl">👋</span>
            <span className="text-lg font-bold text-gray-800">Hello!</span>
          </motion.div>

          {/* Location Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20, rotate: -5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ delay: 0.6, type: "spring" }}
            className="absolute top-12 -left-32 bg-white p-3 pr-6 rounded-2xl shadow-lg flex items-center gap-3 max-w-[200px] scale-75 md:scale-100 origin-right"
          >
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center shrink-0">
              <span className="text-xl">📍</span>
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">
                Based in India
              </p>
              <p className="text-lg font-bold text-gray-800 leading-tight">
                Chennai
              </p>
            </div>
          </motion.div>

          {/* Flame Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0, rotate: 20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.7, type: "spring" }}
            className="absolute bottom-4 -right-4 md:right-4 bg-white p-3 rounded-full shadow-lg w-14 h-14 flex items-center justify-center"
          >
            <span className="text-2xl">👨🏻‍💻</span>
          </motion.div>
        </div>

        {/* Text Below Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-8 text-center pointer-events-auto max-w-2xl px-4 flex flex-col items-center gap-4"
        >
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-gray-900 dark:text-white leading-[0.9]">
            Hey, I&apos;m {DATA.name}.
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
            {DATA.description}
          </p>
        </motion.div>
      </div>

      {/* Draggable Images */}
      {items.map((item, index) => (
        <DragItem
          key={index}
          src={item.src}
          label={item.label}
          containerRef={containerRef}
          isMobile={isMobile}
          className={clsx(
            "absolute z-20 flex flex-col items-center gap-3",
            // Mobile: Bigger (w-40), Desktop: specific width from item
            "w-40",
            item.className,
            !isMobile && "cursor-grab active:cursor-grabbing",
          )}
          style={{
            ...(isMobile ? mobilePositions : initialPositions)[index % 4],
          }}
          index={index}
        />
      ))}
    </section>
  );
}

interface DragItemProps {
  src: string;
  label: string;
  containerRef: React.RefObject<HTMLDivElement | null>;
  className?: string;
  style?: MotionStyle;
  index: number;
  isMobile: boolean;
}

function DragItem({
  src,
  label,
  containerRef,
  className,
  style,
  index,
  isMobile,
}: DragItemProps) {
  return (
    <motion.div
      drag={!isMobile}
      dragConstraints={containerRef}
      dragElastic={0.2}
      dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
      whileHover={
        !isMobile
          ? { scale: 1.1, rotate: Math.random() * 10 - 5, zIndex: 50 }
          : undefined
      }
      whileDrag={{ scale: 1.2, zIndex: 100, rotate: Math.random() * 20 - 10 }}
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        type: "spring",
        duration: 0.8,
        delay: index * 0.1,
      }}
      className={className}
      style={style}
    >
      <div className="relative w-full aspect-square pointer-events-none">
        <Image
          src={src}
          alt={label}
          fill
          className="object-contain drop-shadow-xl"
          draggable={false}
          priority
        />
      </div>

      {/* Caption Label - Visible only on Desktop */}
      <div className="hidden md:flex items-center justify-center bg-white px-4 py-1.5 rounded-full shadow-lg border border-gray-100">
        <span className="text-xs font-semibold text-gray-600 tracking-wide">
          {label}
        </span>
      </div>
    </motion.div>
  );
}
