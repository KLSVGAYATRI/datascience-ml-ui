import React from "react";
import { Globe, Code, Settings, Rocket, Handshake, LifeBuoy } from "lucide-react";
import { FeatureStack } from "../ui/feature-stack";

const features = [
  {
    icon: Code,
    title: "Expertise Across Technologies",
    description:
      "With 4+ years of industry experience, our team specializes in a wide range of technologies—from web development and mobile apps to cloud and DevOps solutions.",
  },
  {
    icon: Settings,
    title: "Customized IT Solutions",
    description:
      "We don’t believe in one-size-fits-all. Lomaa crafts tailored solutions to meet your unique business needs, ensuring maximum value and efficiency.",
  },
  {
    icon: Rocket,
    title: "Agile & Fast Delivery",
    description:
      "Using agile methodologies, we deliver high-quality results on time—accelerating your go-to-market without compromising quality.",
  },
  {
    icon: Handshake,
    title: "Client-First Approach",
    description:
      "At Lomaa, we prioritize transparency, communication, and long-term partnerships. Your goals are our mission.",
  },
  {
    icon: LifeBuoy,
    title: "Reliable Support & Maintenance",
    description:
      "Our commitment doesn’t end at delivery. We offer 24/7 support, performance monitoring, and continuous improvements to keep your systems running smoothly.",
  },
  {
    icon: Globe,
    title: "Global Reach with Local Touch",
    description:
      "While we serve clients globally, we offer a personalized experience tailored to your region, language, and time zone.",
  },
];

const WhyLomaa: React.FC = () => {
  return (
    <section className="min-h-screen pt-[72px]">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 md:gap-12 xl:gap-16">
          {/* Left side - Sticky content */}
          <div className="left-0 md:sticky md:py-12 flex flex-col justify-center" style={{ top: '72px', height: 'calc(100vh - 72px)' }}>
            <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight mb-4 w-fit">
              Why Lomaa
            </span>
            <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-6">
              Our Promise to <span className="text-blue-600">You</span>
            </h4>
            <p className="text-md text-neutral-500 max-w-2xl pb-4">
              At Lomaa IT Solutions, we blend innovation with deep expertise to
              deliver tailored IT solutions and build lasting partnerships that
              drive your digital success.
            </p>
          </div>

          {/* Right side - Stacking cards */}
          <div className="relative">
            <FeatureStack features={features} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyLomaa;
