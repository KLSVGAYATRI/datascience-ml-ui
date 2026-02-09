"use client";
import Image from "next/image";
import { ReactNode, useState } from "react";
import { bookCall, cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight,Target, Rocket, Eye } from "lucide-react";
import { AnimatedButton } from "./Button/AnimatedButton";
import { IconAim } from "@/icons/IconAim";
import { IconMission } from "@/icons/IconMission";
import { IconVision } from "@/icons/IconVision";

export const Highlight = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <span
      className={cn(
        "bg-primary/90 p-1 py-0.5 font-light text-white dark:bg-cyan-600/20 dark:text-cyan-600",
        className
      )}
    >
      {children}
    </span>
  );
};

const testimonials = [
  {
    text: (
      <p>
        Lomaa IT has been instrumental in streamlining{" "}
        <Highlight> our healthcare solutions. </Highlight>
        Their precision and reliability make them a trusted technology partner.
      </p>
    ),
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    name: "Briana Patton",
    role: "Operations Manager",
  },
  {
    text: (
      <p>
        The team at Lomaa IT delivered secure, scalable solutions tailored to
        government needs.{" "}
        <Highlight>
          Their commitment to public sector efficiency is commendable
        </Highlight>
      </p>
    ),
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    name: "Bilal Ahmed",
    role: "IT Manager",
  },
  {
    text: (
      <p>
        <Highlight>
          Lomaa IT Solutions has been instrumental in enhancing our healthcare
          software platforms.
        </Highlight>{" "}
        Their expertise in health tech and seamless integration with our systems
        ensured greater efficiency and accuracy.
      </p>
    ),
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    name: "Saman Malik",
    role: "Customer Support Lead",
  },
  {
      text: (
        <p>
          The{" "}
          <Highlight>
            Lomaa team brought reliability and innovation to our digital
            infrastructure.{" "}
          </Highlight>
          Their quick turnaround times and scalable solutions have made a
          significant impact on our store operations.
        </p>
      ),
      image: "https://randomuser.me/api/portraits/men/4.jpg",
      name: "Omar Raza",
      role: "CEO",
    },
    {
      text: (
        <p>
          Lomaa delivered cutting-edge solutions with remarkable agility.{" "}
          <Highlight>
            Their team understands emerging technologies and executes with
            precision
          </Highlight>{" "}
        </p>
      ),
      image: "https://randomuser.me/api/portraits/women/5.jpg",
      name: "Zainab Hussain",
      role: "Project Manager",
    },
    {
        text: (
          <p>
            Lomaa IT Solutions exceeded{" "}
            <Highlight>
              our expectations with their technical capabilities and project
              management.
            </Highlight>{" "}
            They’re a valuable extension of our team.
          </p>
        ),
        image: "https://randomuser.me/api/portraits/women/6.jpg",
        name: "Aliza Khan",
        role: "Business Analyst",
      },
];

const features = [
  {
    icon: <Target stroke="#82cb15" size={72} strokeWidth={2} />,
    title: "Our Aim",
    description:
      "To be a trusted global IT partner by delivering innovative and reliable solutions that drive business growth.",
  },
  {
    icon: <Rocket stroke="#82cb15" size={72} strokeWidth={2} />,
    title: "Our Mission",
    description:
      "To empower businesses with scalable web, mobile, and digital services that create lasting value.",
  },
  {
    icon: <Eye stroke="#82cb15" size={72} strokeWidth={2} />,
    title: "Our Vision",
    description:
      "To build a smarter digital future where technology is accessible and impactful for every business.",
  },
];

const ourjourney = [
  {
    year: "2019",
    title: "Launched First Product",
    description: "Launched first product and secured initial clients.",
  },
  {
    year: "2020",
    title: "Market Expansion",
    description: "Expanded to USA and Australia markets.",
  },
  {
    year: "2021",
    title: "Government Clients",
    description:
      "Commenced serving government clients from the AP government and India's central government.",
  },
  {
    year: "2022",
    title: "Enterprise Growth",
    description: "Reached 100+ enterprise clients worldwide.",
  },
  {
    year: "2023",
    title: "AI-Powered Solutions",
    description: "Opened new office in Ireland to serve European clients.",
  },
  {
    year: "2024",
    title: "European Expansion",
    description: "Started AI-powered analytics platform.",
  },
  {
    year: "2025",
    title: "Future Growth",
    description: "Projected to double revenue and expand global presence.",
  },
];

export default function AboutHeroSection() {
  const [current, setCurrent] = useState(0);

  const nextTestimonial = () => {
    if (current < testimonials.length - 1) {
      setCurrent((prev) => prev + 1);
    }
  };

  const prevTestimonial = () => {
    if (current > 0) {
      setCurrent((prev) => prev - 1);
    }
  };

  const t = testimonials[current];

  return (
    <section id="hero">
      <div className="container mx-auto px-12 py-5 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left side content */}
          <div className="space-y-2 p-10">
            <div className="text-center space-y-2 mx-auto lg:text-left lg:mx-0">
              <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-6 relative">
                About Us
              </h4>
            </div>
            <p className="text-md text-neutral-500 max-w-2xl mx-auto pb-4">
              Lomaa IT Solutions is a forward-thinking technology company
              offering innovative IT services, including software development,
              web and mobile apps, cloud solutions, and IT consulting. With a
              focus on quality, innovation, and client success, the company
              delivers tailored digital solutions that help businesses grow and
              thrive in the digital era.
            </p>
            <div className="flex justify-center lg:justify-start">
              <AnimatedButton
                text="Let's Talk"
                onClick={() => {
                  bookCall();
                }}
              />
            </div>
          </div>

          {/* Right side carousel */}
          <div className="relative w-full max-w-md mx-auto">
            <div className="p-6 border rounded-lg shadow-md bg-white">
              <div className="flex items-center gap-3">
                <Image
                  src={t.image}
                  alt={t.name}
                  width={50}
                  height={50}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
              <div className="mt-4 text-gray-700">{t.text}</div>
            </div>

            {/* Controls below card */}
            <div className="flex justify-center items-center gap-6 mt-6">
              {/* Prev Button */}
              <button
                onClick={prevTestimonial}
                disabled={current === 0}
                className={`p-2 rounded-full border text-gray-700 transition
                  ${
                    current === 0
                      ? "border-gray-300 text-gray-300 cursor-not-allowed"
                      : "border-gray-400 hover:bg-gray-100"
                  }`}
              >
                <ArrowLeft size={20} />
              </button>

              {/* Next Button */}
              <button
                onClick={nextTestimonial}
                disabled={current === testimonials.length - 1}
                className={`p-2 rounded-full border text-gray-700 transition
                  ${
                    current === testimonials.length - 1
                      ? "border-gray-300 text-gray-300 cursor-not-allowed"
                      : "border-gray-400 hover:bg-gray-100"
                  }`}
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* about aim mission vission */}

      <section className="px-6 py-24 md:px-24 bg-white">
        <div className="max-w-7xl mx-auto text-center flex flex-col gap-y-4 items-center">
          <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2 flex gap-4">
            <span className="flex items-center gap-2">
              Aim
              <IconAim />
            </span>
            <span className="flex items-center gap-2">
              Mission
              <IconMission />
            </span>
            <span className="flex items-center gap-2">
              Vision
              <IconVision />
            </span>
          </h4>
          <p className="text-md text-neutral-500 max-w-2xl mx-auto pb-4">
            At Lomaa IT Solutions, our aim, mission, and vision guide everything
            we do - delivering value-driven IT services while shaping a smarter
            digital future.
          </p>
        </div>

        {/* only 3 centered cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-20 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-5 rounded-[1.75rem] bg-[linear-gradient(107deg,_hsla(0,0%,0%,0.04)_14.22%,_hsla(0,0%,0%,0.04)_88.76%)] relative min-h-60"
            >
              <div className="mb-4 text-black flex absolute -right-[1rem] -bottom-[1rem]">
                {feature.icon}
              </div>
              <h3 className="text-sm text-[#050505e0] mb-2 ">
                {feature.title}
              </h3>
              <p className="text-[#0000008f] text-sm leading-relaxed ">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* about our journey */}

      <section className="px-6 py-24 md:px-24 bg-white">
        <div className="max-w-7xl mx-auto text-center flex flex-col gap-y-4 items-center">
          <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight">
            The Journey of Lomaa
          </span>
          <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2">
            How We Grew Over the Years
          </h4>
          <p className="text-md text-neutral-500 max-w-2xl mx-auto pb-4">
            At Lomaa IT Solutions, each year marks a step forward in our mission
            to innovate and empower businesses. Here’s a look at our journey
            from foundation to the future.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 py-20">
          {ourjourney.map((ojourney, index) => (
            <div
              key={index}
              className={`p-10 rounded-[1.75rem] ${
                index !== ourjourney.length - 1
                  ? "bg-[linear-gradient(107deg,_hsla(0,0%,0%,0.04)_14.22%,_hsla(0,0%,0%,0.04)_88.76%)]"
                  : "bg-[#82cb15]"
              }`}
            >
              <div
                className={`mb-4 text-[2rem] font-bold ${
                  index !== ourjourney.length - 1 ? "text-black" : "text-white"
                }`}
              >
                {ojourney.year}
              </div>
              <h3
                className={`text-sm ${
                  index !== ourjourney.length - 1
                    ? "text-[#050505e0]"
                    : "text-white"
                } mb-2`}
              >
                {ojourney.title}
              </h3>
              <p
                className={`${
                  index !== ourjourney.length - 1
                    ? "text-[#0000008f]"
                    : "text-white"
                } text-sm leading-relaxed`}
              >
                {ojourney.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}