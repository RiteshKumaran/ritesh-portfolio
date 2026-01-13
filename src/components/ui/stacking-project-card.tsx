"use client";

import { Badge } from "@/components/ui/badge";
import { motion, MotionValue, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

interface Props {
  project: {
    title: string;
    description: string;
    dates: string;
    technologies: readonly string[];
    image?: string;
    video?: string;
    links?: readonly {
      icon: React.ReactNode;
      type: string;
      href: string;
    }[];
    href?: string;
  };
  index: number;
  color: string;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

export const StackingProjectCard = ({
  project,
  index,
  color,
  progress,
  range,
  targetScale,
}: Props) => {
  const container = useRef(null);
  // Fixed: useTransform must be unconditional
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="h-screen flex items-center justify-center sticky top-0"
    >
      <motion.div
        style={{
          backgroundColor: color,
          scale,
          top: `calc(-5vh + ${index * 25}px)`,
        }}
        className="flex flex-col relative -top-[25%] h-[650px] md:h-[800px] w-full max-w-3xl rounded-3xl overflow-hidden shadow-xl"
      >
        <div className="flex flex-col h-full">
            {/* Image/Media Area - Top 60% */}
            <div className="h-[60%] w-full p-6 pb-0">
                <div className="relative h-full w-full rounded-t-2xl overflow-hidden bg-white/20 shadow-sm border-t border-x border-white/20">
                    {project.video ? (
                        <video
                        src={project.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover object-top"
                        />
                    ) : project.image ? (
                        <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover object-top"
                        />
                    ) : null}
                </div>
            </div>

            {/* Content Area - Bottom 40% */}
            <div className="flex flex-col justify-between flex-grow p-8 sm:p-6 pt-4 bg-transparent">
                <div className="flex flex-col gap-4">
                    {/* Tags (Pill) */}
                     <div className="flex flex-wrap gap-2">
                        {project.technologies?.slice(0, 2).map((tag) => (
                            <Badge key={tag} className="bg-black text-white hover:bg-black/80 rounded-full px-3 py-1 text-xs border-0 backdrop-blur-md">
                                {tag}
                            </Badge>
                        ))}
                    </div>

                    {/* Title & Description */}
                    <div className="space-y-2">
                         <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">{project.title}</h2>
                         <p className="text-sm md:text-base text-gray-800/90 leading-relaxed font-medium ">
                            {project.description}
                        </p>
                    </div>
                </div>

                {/* Footer/Buttons */}
                <div className="flex items-center gap-4 mt-6">
                     {project.links?.map((link, idx) => (
                        <Link 
                            key={idx} 
                            href={link.href}
                            target="_blank"
                            className="p-3 cursor-custom rounded-full bg-white/50 text-gray-900 hover:bg-white hover:scale-110 transition-all border border-black/5 [&_svg]:size-6"
                        >
                            {link.icon}
                        </Link>
                     ))}
                </div>
            </div>
        </div>
      </motion.div>
    </div>
  );
};
