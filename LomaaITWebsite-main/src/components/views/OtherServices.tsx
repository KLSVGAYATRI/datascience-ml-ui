import { FC } from "react";
import { BrainCog, Cpu, BarChart4, Network } from "lucide-react";
import { AnimatedButton2 } from "../Button/AnimatedButton2";
import Link from "next/link";

const services = [
  {
    title: "Gene AI",
    description:
      "Unlock personalized insights and automation through genetic-based AI solutions.",
    icon: BrainCog,
    link: "/geneai",
  },
  {
    title: "Machine Learning",
    description:
      "Predict outcomes and automate decisions with intelligent ML models.",
    icon: Cpu,
    link: "/machine-learning"
  },
  {
    title: "Data Science & Analytics",
    description:
      "Make informed decisions using powerful data visualization and insights.",
    icon: BarChart4,
    link: "/datascience-analystics"
  },
  {
    title: "Business Intelligence",
    description: "Transform raw data into actionable strategies with BI tools.",
    icon: Network,
    link: "/business-intelligence"
  },
];

const Others: FC = () => {
  return (
    <section className="pt-10 pb-16 px-4 md:px-20 relative bg-white z-10">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Left Content */}
        <div className="flex flex-col gap-y-4 items-start sticky top-[6.25rem]">
          <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight">
            Smart Tech
          </span>
          <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2 max-w-3xl">
            We Transform:{" "}
            <span className="text-[#82cb15]">
              Existing Ones with Technologies That Beat Industry-Best Timelines
            </span>
          </h4>
          <p className="text-md text-neutral-500 max-w-2xl mx-auto pb-4">
            We craft and enhance solutions using AI, ML, and Data to deliver
            speed, insight, and innovation.
          </p>
        </div>

        {/* Right Cards */}
        <div className="flex flex-col gap-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                onClick={() => {
                  window.location.href = service.link;
                }}
                className="p-5 border border-[#bec5d5] border-dashed rounded-[1.75rem] group cursor-pointer hover:bg-gray-50"
              >
                <div className="flex justify-between items-center">
                  <Icon className="mb-4 text-black" size={20} strokeWidth={2} />
                  <AnimatedButton2 />
                </div>

                <h3 className="text-sm text-[#050505e0] mb-2">
                  {service.title}
                </h3>
                <p className="text-[#0000008f] text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Others;
