"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useAnimation,
  useInView,
  useMotionValue,
  useSpring,
  animate,
  Variant,
} from "framer-motion";

const stats: {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
}[] = [
  { value: 7, label: "Years of Business", suffix: "+" },
  { value: 7, label: "Branches" },
  { value: 25, label: "Clients", suffix: "+" },
  { value: 200, label: "Projects", suffix: "+" },
  { value: 97, label: "Client Satisfaction Rate", suffix: "%" },
  { value: 240, label: "Happy End Users", suffix: "+" },
];

const formatValue = (value: number) => {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return value.toString();
};

const CountingNumber = ({
  value,
  duration = 2,
  prefix = "",
  suffix = "",
  start = false,
}: {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  start?: boolean;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
  });

  useEffect(() => {
    if (start) {
      const controls = animate(0, value, {
        duration,
        onUpdate: (latest) => motionValue.set(latest), // ✅ fixed syntax
      });
      return () => controls.stop();
    }
  }, [start, value, duration, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${formatValue(
          Number(latest.toFixed(0))
        )}${suffix}`;
      }
    });
  }, [springValue, prefix, suffix]);

  return <span ref={ref} />;
};

export function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const itemVariants: { hidden: Variant; visible: Variant } = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="stats" className="mt-10 pb-40 relative bg-white z-10">
      <div className="container mx-auto">
        <div className="text-center py-6 mx-auto flex flex-col gap-y-4 items-center">
          <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight">
            Statistics
          </span>
          <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2">
            Our Impact by the Numbers
          </h4>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          ref={ref}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial="hidden"
              animate={controls}
              variants={itemVariants}
              custom={index}
              className="flex flex-col items-center"
            >
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-center">
                <CountingNumber
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  start={isInView} // ✅ animation only starts in view
                />
              </h3>
              <p className="text-sm text-gray-600 text-center">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
