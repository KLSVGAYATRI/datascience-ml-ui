import { useTransform, motion, useScroll, MotionValue } from 'motion/react';
import { useRef } from 'react';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  i: number;
  title: string;
  description: string;
  icon: LucideIcon;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

export const FeatureCard = ({
  i,
  title,
  description,
  icon: Icon,
  progress,
  range,
  targetScale,
}: FeatureCardProps) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start'],
  });

  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className='h-screen flex items-center justify-center sticky'
      style={{ top: '72px' }}
    >
      <motion.div
        style={{
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
        }}
        className={`relative h-[300px] w-full max-w-md rounded-xl p-8 origin-top bg-white/90 backdrop-blur-md border border-gray-200 shadow-lg`}
      >
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 p-3 bg-blue-50 rounded-xl">
            <Icon size={24} strokeWidth={2} className="text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              {title}
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              {description}
            </p>
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <span className="text-2xl font-bold text-blue-600/20">
            {String(i + 1).padStart(2, "0")}
          </span>
        </div>
      </motion.div>
    </div>
  );
};

interface FeatureStackProps {
  features: Array<{
    icon: LucideIcon;
    title: string;
    description: string;
  }>;
}

export const FeatureStack: React.FC<FeatureStackProps> = ({ features }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  return (
    <div ref={container} className="relative">
      {features.map((feature, i) => {
        const targetScale = 1 - (features.length - i) * 0.05;
        return (
          <FeatureCard
            key={`feature_${i}`}
            i={i}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
            progress={scrollYProgress}
            range={[i * 0.25, 1]}
            targetScale={targetScale}
          />
        );
      })}
    </div>
  );
};
