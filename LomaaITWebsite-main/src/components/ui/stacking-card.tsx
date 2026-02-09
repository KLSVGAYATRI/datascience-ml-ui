"use client";
import { ReactLenis } from "lenis/react";
import { useTransform, motion, useScroll, MotionValue } from "motion/react";
import React, { useRef, forwardRef } from "react";
import {
  Code,
  Settings,
  Rocket,
  Handshake,
  LifeBuoy,
  Globe,
  LucideIcon,
} from "lucide-react";
import Image from "next/image";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Code,
  Settings,
  Rocket,
  Handshake,
  LifeBuoy,
};

interface ProjectData {
  title: string;
  description: string;
  icon: string;
  image: string;
}

interface CardProps {
  i: number;
  title: string;
  description: string;
  icon: string;
  image: string;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

export const Card = ({
  i,
  icon,
  image,
  title,
  description,
  progress,
  range,
  targetScale,
}: CardProps) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  const Icon = iconMap[icon] || Globe;

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="h-screen flex items-center justify-center sticky top-0"
    >
      <motion.div
        style={{
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
        }}
        className="flex flex-col relative -top-[25%] h-[450px] w-[100%] rounded-md p-5 origin-top 
                   bg-[linear-gradient(107deg,_hsla(0,0%,0%,0.04)_14.22%,_hsla(0,0%,0%,0.04)_88.76%)] 
                   backdrop-blur-3xl"
      >
        
        <Icon className="mb-2 text-black flex-shrink-0" size={24} strokeWidth={2} />


        <h3 className="text-sm text-[#050505e0] mb-2">{title}</h3>
        <p className="text-[#0000008f] text-sm leading-relaxed">
          {description}
        </p>
        <Image
          src={image}
          alt={title}
          width={[0,1].includes(i) ? "250": "300"}
          height={200}
          className="rounded-md flex-1 mt-10 mb-4 mx-auto"
        />
      </motion.div>
    </div>
  );
};

interface ComponentRootProps {
  projects: ProjectData[];
}

const Component = forwardRef<HTMLElement, ComponentRootProps>(
  ({ projects }, ref) => {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
      target: container,
      offset: ["start start", "end end"],
    });

    return (
      <ReactLenis root>
        <main ref={container}>
          <section className="w-full">
            {projects.map((project, i) => {
              const targetScale = 1 - (projects.length - i) * 0.05;
              return (
                <Card
                  key={`p_${i}`}
                  i={i}
                  icon={project.icon}
                  image={project.image}  // ✅ pass image down
                  title={project.title}
                  description={project.description}
                  progress={scrollYProgress}
                  range={[i * 0.25, 1]}
                  targetScale={targetScale}
                />
              );
            })}
          </section>
        </main>
      </ReactLenis>
    );
  }
);

Component.displayName = "Component";

export default Component;