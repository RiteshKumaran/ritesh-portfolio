"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import React, { useState } from "react";

interface FileFolderProps {
  company: string;
  role: string;
  period: string;
  description: string;
  logoUrl?: string; // Optional logo
  color: string; // Pastel color class or hex
  index: number;
  delay?: number; // Added delay prop
}

export function FileFolder({
  company,
  role,
  period,
  description,
  logoUrl,
  color,
  index,
  delay = 0,
}: FileFolderProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Randomize rotation slightly for organic feel
  const randomRotation = React.useMemo(() => Math.random() * 2 - 1, []);
  // Random sticky note rotation
  const stickyRotation = React.useMemo(() => Math.random() * 10 - 5, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: delay }}
      className="relative w-full mt-10 mb-[-40px] last:mb-0 group" // Negative margin for overlap
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ zIndex: isHovered ? 50 : index }}
    >
      {/* Tab */}
      <motion.div
        className={cn(
          "absolute -top-8 left-0 sm:left-8 px-6 py-2 rounded-t-xl text-sm font-bold border-t border-x border-black/10 shadow-sm flex items-center gap-2",
        )}
        style={{ backgroundColor: color }}
        animate={{
            y: isHovered ? -10 : 0
        }}
      >
        {logoUrl && (
             <div className="relative w-5 h-5 overflow-hidden rounded-full bg-white p-0.5">
                <Image src={logoUrl} alt={company} fill className="object-contain" />
             </div>
        )}
        <span className="text-gray-800">{company}</span>
      </motion.div>

      {/* Main Folder Body */}
      <motion.div
        className={cn(
          "relative w-full h-24 sm:h-28 rounded-xl border border-black/5 shadow-md flex items-center justify-between px-6 sm:px-12 overflow-visible",
        )}
        style={{ backgroundColor: color }}
        animate={{
           y: isHovered ? -10 : 0,
           rotate: isHovered ? 0 : randomRotation, 
           scale: isHovered ? 1.02 : 1
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
         <div className="flex flex-col">
            <h3 className="text-lg sm:text-2xl font-bold text-gray-900">{role}</h3>
            {/* Mobile Company Name (if tab is small or hidden?) - keeping tab visible for now */}
         </div>

         <div className="font-mono text-sm sm:text-lg font-medium text-gray-700/80">
            {period}
         </div>

         {/* Sticky Note Description */}
         <AnimatePresence>
            {isHovered && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: stickyRotation, y: 20 }}
                    animate={{ opacity: 1, scale: 1, rotate: stickyRotation, y: -80 }}
                    exit={{ opacity: 0, scale: 0.8, y: 20 }}
                    className="absolute right-8 sm:right-32 top-0 pointer-events-none z-50 hidden sm:block"
                >
                    <div className="bg-[#fff740] text-black p-4 w-64 shadow-xl transform skew-y-1 font-handwriting text-sm leading-relaxed relative">
                        {/* Paper Clip or Tape visual could act here */}
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-8 bg-black/10 rounded-full border-2 border-gray-400/50"></div>
                        <ul className="list-disc pl-4 space-y-1 font-caveat text-lg">
                            {description.split('. ').filter(Boolean).map((point, i) => (
                                <li key={i}>{point.trim().replace(/\.$/, '')}</li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            )}
         </AnimatePresence>
      </motion.div>
       
       {/* Mobile Description Expander (Since sticky note might not work well on touch/small screens) */}
        <motion.div 
            initial={false}
            animate={{ height: isHovered ? "auto" : 0, opacity: isHovered ? 1 : 0 }}
            className="sm:hidden backdrop-blur-sm overflow-hidden"
        >
            <div className="p-4 text-sm dark:text-white text-gray-800">
                <ul className="list-disc pl-4 space-y-1">
                    {description.split('. ').filter(Boolean).map((point, i) => (
                        <li key={i}>{point.trim().replace(/\.$/, '')}</li>
                    ))}
                </ul>
            </div>
        </motion.div>
    </motion.div>
  );
}
