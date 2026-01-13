"use client";

import { cn } from "@/lib/utils"; // Your shadcn/ui utility for merging classes
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import * as React from "react";

// Define the types for the component props for type-safety and clarity
export interface ArticleCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tag: string;
  date: {
    month: string;
    day: number;
  };
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  location: {
    city: string;
    country: string;
  };
}

const ArticleCard = React.forwardRef<HTMLDivElement, ArticleCardProps>(
  (
    { className, tag, date, title, description, imageUrl, imageAlt, location },
    ref
  ) => {
    // Animation variants for Framer Motion
    const cardVariants = {
      initial: { opacity: 0, y: 20 },
      animate: {
        opacity: 1,
        y: 0,
      },
      hover: {
        y: -5,
        scale: 1.02,
        boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.15)",
      },
    };

    return (
      <motion.div
        ref={ref}
        className={cn(
          "w-full h-full flex flex-col overflow-hidden rounded-2xl border text-card-foreground shadow-sm bg-white/90 dark:bg-neutral-900/50 backdrop-blur-sm",
          className
        )}
        variants={cardVariants}
        initial="initial"
        animate="animate"
        whileHover="hover"
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="p-6 flex-1 flex flex-col">
          {/* Header section with tag and date */}
          <header className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              {tag}
            </span>
            <div className="flex items-center text-xs font-semibold">
              <span className="rounded-l-md bg-secondary px-2.5 py-1.5 text-secondary-foreground">
                {date.month.toUpperCase()}
              </span>
              <span className="rounded-r-md bg-primary px-2.5 py-1.5 text-primary-foreground">
                {date.day}
              </span>
            </div>
          </header>

          {/* Main content section */}
          <main className="space-y-2 flex-1">
            <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
            <p className="text-sm text-muted-foreground line-clamp-3">
              {description}
            </p>
          </main>
        </div>

        {/* Image section with location overlay */}
        <div className="relative aspect-[16/10] overflow-hidden rounded-b-2xl rounded-t-lg flex-shrink-0">
          <motion.img
            src={imageUrl}
            alt={imageAlt}
            className="h-full w-full object-cover will-change-transform"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            style={{ transform: "translateZ(0)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t dark:from-black/60 dark:via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 flex items-center gap-2 p-4 text-white">
            <MapPin className="h-4 w-4" />
            <div>
              <p className="text-sm font-semibold">{location.city}</p>
              <p className="text-xs">{location.country}</p>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }
);
ArticleCard.displayName = "ArticleCard";

export { ArticleCard };
