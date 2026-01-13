"use client";

// import { HackathonCard } from "@/components/hackathon-card";
import { BlurFade } from "@/components/ui/blur-fade";
// import { ProjectCard } from "@/components/project-card";
// import { ResumeCard } from "@/components/resume-card";
import ExpandableCard from "@/components/ExpandableCard";
import Hero from "@/components/Hero";
import { ResumeCard } from "@/components/resume-card";
import { Button } from "@/components/ui/button";
import { ArticleCard } from "@/components/ui/card-23";
import { FileFolder } from "@/components/ui/file-folder";
import { Highlighter } from "@/components/ui/highlighter";
import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import { StackingProjectCard } from "@/components/ui/stacking-project-card";
import { useSplashContext } from "@/contexts/splash-context";
import { DATA } from "@/data/resume";
import { useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  SiCplusplus,
  SiFirebase,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const BLUR_FADE_DELAY = 0.02;
const EVENTS_PER_PAGE = 4;
const PASTEL_COLORS = [
  "#b4d5ffff", // mild blue
  "#ffedd5", // mild orange 
  "#fef3c7", // mild yellow
  "#dcfce7", // mild green
  "#f3e8ff", // mild purple
];

function ProjectsSection() {
  const projectContainer = useRef(null);
  const { scrollYProgress } = useScroll({
    target: projectContainer,
    offset: ["start start", "end end"],
  });

  return (
    <section id="projects" className="space-y-12" ref={projectContainer}>
      <div className="space-y-12 w-full">
        <BlurFade delay={BLUR_FADE_DELAY * 11} inView>
          <div className="flex flex-col items-start justify-center space-y-4 text-left">
            <div className="space-y-2">
              
              <h2 className="text-4xl font-bold tracking-tight sm:text-7xl">
                Selected Works
              </h2>
              <p className="text-muted-foreground text-xl max-w-2xl">
                I&apos;ve worked on a variety of projects, from portfolios to
                web applications. Here are a few of my favorites.
              </p>
            </div>
          </div>
        </BlurFade>
        
        <div className="w-full">
          {DATA.projects.map((project, id) => {
            const targetScale = 1 - (DATA.projects.length - id) * 0.05;
            const range = [id * 0.25, 1] as [number, number];
            
            return (
              <StackingProjectCard
                key={project.title}
                project={project}
                index={id}
                color={PASTEL_COLORS[id % PASTEL_COLORS.length]}
                progress={scrollYProgress}
                range={range}
                targetScale={targetScale}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  const { isLoading } = useSplashContext();
  const [visibleEvents, setVisibleEvents] = useState(EVENTS_PER_PAGE);
  const [isMobile, setIsMobile] = useState(false);
  /* eslint-disable @typescript-eslint/no-unused-vars */
  const [activeTab, setActiveTab] = useState("all");
  /* eslint-enable @typescript-eslint/no-unused-vars */

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.matchMedia("(max-width: 768px)").matches);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const outerRadius = isMobile ? 140 : 180;
  const innerRadius = isMobile ? 100 : 100;
  const outerIconSize = isMobile ? 30 : 50;
  const innerIconSize = isMobile ? 20 : 40;

  // Don't render content until splash screen is done
  if (isLoading) {
    return null;
  }
  return (
    <main className="flex flex-col min-h-[100dvh] justify-center items-center space-y-10">
     
     <Hero/>
     <div className="w-full max-w-6xl mx-auto px-6 md:px-12 py-24 space-y-32">
       {/* Your Content/Components */}
       <section id="about" className="space-y-8">
         <BlurFade delay={BLUR_FADE_DELAY * 3} inView>
           <h2 className="text-4xl font-bold tracking-tight sm:text-7xl mb-4">About</h2>
         </BlurFade>
         <BlurFade delay={BLUR_FADE_DELAY * 4} inView>
           <div className="prose max-w-4xl text-pretty font-sans text-xl sm:text-2xl leading-relaxed text-muted-foreground dark:text-gray-300">
             Leading a community of tech enthusiasts as the{" "}
             <Highlighter strokeWidth={1} action="underline">
               Technical Lead
             </Highlighter>{" "}
             of the Developer Student Club (DSC). I am a 3rd-year B.Tech CSE
             student at SRMIST Ramapuram, driven by a deep curiosity for
             innovation. I focus on empowering my peers with practical skills in{" "}
             <Highlighter action="underline" strokeWidth={1}>
               AI and web technologies
             </Highlighter>{" "}
             through hands-on workshops and collaborative projects. Beyond my
             technical roles, I am passionate about exploring new ideas and
             experiences, always seeking opportunities to grow, collaborate, and
             create impactful solutions, both in technology and in life.
           </div>
         </BlurFade>
       </section>

       <section id="work" className="space-y-12">
         <div className="flex min-h-0 flex-col gap-y-8">
           <BlurFade delay={BLUR_FADE_DELAY * 5} inView>
             <h2 className="text-4xl font-bold tracking-tight sm:text-7xl">Experience</h2>
           </BlurFade>
           {DATA.work.map((work, id) => (
              <FileFolder
                 key={work.company}
                 company={work.company}
                 logoUrl={work.logoUrl}
                 role={work.title}
                 period={`${work.start} - ${work.end ?? "Present"}`}
                 description={work.description}
                 color={PASTEL_COLORS[id % PASTEL_COLORS.length]}
                 index={id}
                 delay={BLUR_FADE_DELAY * 6 + id * 0.05}
               />
           ))}
           
           <BlurFade delay={BLUR_FADE_DELAY * 7} inView>
             <h2 className="text-4xl font-bold tracking-tight sm:text-6xl mt-14 mb-8">Education</h2>
           </BlurFade>
           {DATA.education.map((education, id) => (
             <BlurFade
               key={education.school}
               delay={BLUR_FADE_DELAY * 8 + id * 0.05}
               inView
             >
               <ResumeCard
                 key={education.school}
                 
                 logoUrl={education.logoUrl}
                 altText={education.school}
                 title={education.school}
                 subtitle={education.degree}
                 period={`${education.start} - ${education.end}`}
                 className="py-6"
               />
             </BlurFade>
           ))}
         </div>
       </section>

       <section id="skills" className="space-y-12">
         <div className="flex flex-col gap-y-8 w-full">
           <BlurFade delay={BLUR_FADE_DELAY * 9} inView>
             <h2 className="text-4xl font-bold tracking-tight sm:text-7xl">Skills</h2>
           </BlurFade>
           <BlurFade delay={BLUR_FADE_DELAY * 9} inView>
             <div className="relative flex w-full h-[500px] flex-col items-center justify-center overflow-hidden bg-background/5 ">
               <OrbitingCircles iconSize={outerIconSize} radius={outerRadius}>
                 <SiJavascript size={outerIconSize} className="text-yellow-400" />
                 <SiReact size={outerIconSize} className="text-blue-400" />
                 <SiTypescript size={outerIconSize} className="text-blue-600" />
                 <SiTailwindcss size={outerIconSize} className="text-cyan-400" />
                 <SiNodedotjs size={outerIconSize} className="text-green-500" />
                 <SiNextdotjs size={outerIconSize} className="dark:text-white" />
               </OrbitingCircles>
               <OrbitingCircles iconSize={innerIconSize} radius={innerRadius} reverse speed={2}>
                 <SiPython size={innerIconSize} className="text-blue-500" />
                 <SiCplusplus size={innerIconSize} className="text-blue-600" />
                 <SiFirebase size={innerIconSize} className="text-orange-400" />
                 <SiMysql size={innerIconSize} className="text-blue-500" />
                 <SiMongodb size={innerIconSize} className="text-green-500" />
               </OrbitingCircles>
             </div>
           </BlurFade>
         </div>
       </section>

       <ProjectsSection />

       <section id="events" className="space-y-12">
         <div className="flex flex-col gap-y-8">
           <BlurFade delay={BLUR_FADE_DELAY * 10} inView>
             <h2 className="text-4xl font-bold tracking-tight sm:text-7xl">Events</h2>
           </BlurFade>
           <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
             {DATA.events.slice(0, visibleEvents).map((event, id) => (
               <BlurFade
                 key={event.title}
                 delay={BLUR_FADE_DELAY + id / 17}
                 inView
               >
                 <ArticleCard
                   tag={event.tag}
                   date={event.date}
                   title={event.title}
                   description={event.description}
                   imageUrl={event.imageUrl}
                   imageAlt={event.imageAlt}
                   location={event.location}
                 />
               </BlurFade>
             ))}
           </div>
           {visibleEvents < DATA.events.length && (
             <BlurFade delay={BLUR_FADE_DELAY * 12} inView>
               <div className="flex justify-center mt-12">
                 <Button
                   onClick={() =>
                     setVisibleEvents((prev) => prev + EVENTS_PER_PAGE)
                   }
                   variant="outline"
                   className="px-8 py-6 text-lg"
                 >
                   Load More
                 </Button>
               </div>
             </BlurFade>
           )}
         </div>
       </section>

       <section className="mb-24" id="contact">
         <ExpandableCard />
       </section>
      </div>
    </main>
  );
}
