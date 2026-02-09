import React from "react";
import { ClipboardList, Laptop, Server, CheckCircle } from "lucide-react";

const features = [
  {
    icon: <ClipboardList size={20} strokeWidth={2} />,
    title: "Choose A Service",
    description:
      "Pick the service you need from our offerings to get started. From web development to custom software, we guide you in selecting what aligns with your goals.",
  },
  {
    icon: <Laptop size={20} strokeWidth={2} />,
    title: "Online Requirements",
    description:
      "We gather all essential requirements including content, features, branding, and workflows—ensuring clarity before development starts.",
  },
  {
    icon: <Server size={20} strokeWidth={2} />,
    title: "Support & Hosting",
    description:
      "Once deployed, we manage hosting, monitor performance, and offer 24/7 support to ensure your application runs securely and efficiently.",
  },
  {
    icon: <CheckCircle size={20} strokeWidth={2} />,
    title: "Final Solution",
    description:
      "We deliver a fully tested, scalable product along with documentation and long-term support for updates, integrations, or future enhancements.",
  },
];

const OurProcess: React.FC = () => {
  return (
    <section className="px-4 py-40 md:px-20 bg-white relative z-10" id="ourprocess">
      <div className="max-w-7xl mx-auto text-center flex flex-col gap-y-4 items-center">
        <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight">
          Our Process
        </span>
        <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2 max-w-3xl">
          How We Work With You:{" "}
          <span className="text-[#82cb15]">
            Our Proven & Transparent Process
          </span>
        </h4>
        <p className="text-md text-neutral-500 max-w-2xl mx-auto pb-4">
          At Lomaa IT Solutions, we follow a structured and transparent process
          that ensures high-quality outcomes at every stage. From planning to
          post-launch support, we collaborate closely with you to turn your
          ideas into impactful solutions.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 py-20">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`p-5 rounded-[1.75rem] relative overflow-hidden ${index === 3 ? 'bg-[#82cb15]' : 'bg-[linear-gradient(107deg,_hsla(0,0%,0%,0.04)_14.22%,_hsla(0,0%,0%,0.04)_88.76%)]'}`}
          >
            <div className={`mb-4 ${index === 3 ? 'text-white' : 'text-black'}`}>{feature.icon}</div>
            <h3 className={`text-sm mb-2 ${index === 3 ? 'text-white' : 'text-[#050505e0]'}`}>{feature.title}</h3>
            <p className={`text-sm leading-relaxed ${index === 3 ? 'text-white' : 'text-[#0000008f]'}`}>
              {feature.description}
            </p>
            <span
              className="absolute -bottom-[2rem] -right-[1.5rem] text-[15rem] font-bold leading-none text-transparent select-none"
              style={{
                WebkitTextStroke: "1px transparent",
                WebkitTextFillColor: "transparent",
                backgroundImage:
                  index === 3 
                    ? "linear-gradient(107deg, rgba(255, 255, 255, 0.8) 14.22%, rgba(0, 0, 0, 0.04) 88.76%)"
                    : "linear-gradient(107deg, hsla(0,0%,0%,0.04) 14.22%, hsla(0,0%,0%,0.04) 88.76%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
            >
              {index + 1}
            </span>
            {/* <div className={cn(Styles.cardMaskNumber)}>{index+1}</div> */}
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurProcess;
