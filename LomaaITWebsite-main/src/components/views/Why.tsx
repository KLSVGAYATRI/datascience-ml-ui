'use client';

import React from "react";
import CardSwap, { Card } from "@/components/ui/stacking-cards-1";
import { IconQuestion } from "@/icons/IconQuestion";
import { IconRightHandDrawn } from "../Icons/IconRightHandDrawn";


const features = [
  {
    icon: "Code",
    title: "Expertise Across Technologies",
    description:
      "With 4+ years of industry experience, our team specializes in a wide range of technologies—from web development and mobile apps to cloud and DevOps solutions.",
    image: "/innovation.svg",
  },
  {
    icon: "Settings",
    image: "/settings.svg",
    title: "Customized IT Solutions",
    description:
      "We don’t believe in one-size-fits-all. Lomaa crafts tailored solutions to meet your unique business needs, ensuring maximum value and efficiency.",
  },
  {
    icon: "Rocket",
    image: "/speed.svg",
    title: "Agile & Fast Delivery",
    description:
      "Using agile methodologies, we deliver high-quality results on time—accelerating your go-to-market without compromising quality.",
  },
  {
    icon: "Handshake",
    image: "/trust.svg",
    title: "Client-First Approach",
    description:
      "At Lomaa, we prioritize transparency, communication, and long-term partnerships. Your goals are our mission.",
  },
  {
    icon: "LifeBuoy",
    image: "/support.svg",
    title: "Reliable Support & Maintenance",
    description:
      "Our commitment doesn’t end at delivery. We offer 24/7 support, performance monitoring, and continuous improvements to keep your systems running smoothly.",
  },
  {
    icon: "Globe",
    image: "/lastone.svg",
    title: "Global Reach with Local Touch",
    description:
      "While we serve clients globally, we offer a personalized experience tailored to your region, language, and time zone.",
  },
];

export default function WhyLomaa() {
  return (
    <section
      className="relative z-10 bg-white pt-24 pb-10"
      id="whylomaa"
    >
      <div className="container mx-auto px-6 md:px-14">
        <div className="grid md:grid-cols-2 md:gap-12 xl:gap-16 sm:grid-cols-1">
          {/* Left side - Sticky content */}
          <div
            className="left-0 md:sticky md:h-screen md:py-12 flex flex-col"
            style={{ top: "72px" }}
          >
            <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight mb-4 w-fit relative">
              Why Lomaa
              <IconQuestion className="absolute -top-[2rem] -right-[3rem]" />
            </span>
            <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-6 relative">
              Our Promise:{" "}
              <span className="text-[#82cb15]">
                Innovation, Expertise, and Lasting Partnerships
              </span>
              <IconRightHandDrawn className="absolute md:-top-16 md:-right-16 top-48 -right-14.5" />
            </h4>
            <p className="text-md text-neutral-500 max-w-2xl mx-auto pb-4">
              At Lomaa IT Solutions, we blend innovation with deep expertise to
              deliver tailored IT solutions and build lasting partnerships that
              drive your digital success.
            </p>
          </div>

          {/* Right side - Scrolling cards */}
          <div className="flex w-2 h-2 items-center justify-center md:mt-[34em] md:mb-[5em] md:mx-auto mt-[20em] ml-[5.2em] md:pb-[0em] pb-[3em]">
            <div className="relative w-full max-w-md sm:max-w-lg md:max-w-sm">
              <CardSwap
                cardDistance={45}
                verticalDistance={55}
                delay={4000}
                pauseOnHover={true}
                easing="power"
              >
                {features.map((feature, index) => (
                  <Card key={index}>
                    <div className="flex flex-col items-center text-center p-1 md:pb-[-5em] w-56 sm:w-64 h-60 sm:h-72 mx-auto">                      <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-26 h-24 mb-6 "
                    />
                      <h3 className="text-sm font-bold mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-xs text-neutral-300">
                        {feature.description}
                      </p>
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}