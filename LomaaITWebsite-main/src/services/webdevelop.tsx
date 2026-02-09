"use client";

import React from "react";
import Image from "next/image";
import { TestimonialsRow } from "@/components/ui/testimonials-columns-1";
import { cn } from "@/lib/utils";

// Import icons
import {
  SiNextdotjs,
  SiTailwindcss,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiMysql,
  SiExpress,
  SiGithub,
} from "react-icons/si";
import { FaDatabase, FaServer } from "react-icons/fa";

import IdeaCTA from "@/components/views/LetsBuild";
import { IconHealthCare } from "@/icons/IconHealthCare";
import { IconEcommerce } from "@/icons/IconEcommerce";
import { IconSocialMedia } from "@/icons/IconSocialMedia";
import { IconLogistics } from "@/icons/IconLogistics";
import { IconRestaurant } from "@/icons/IconRestaurant";
import { IconConstruction } from "@/icons/IconConstruction";
import { IconFinTech } from "@/icons/IconFinTech";
import { IconEducation } from "@/icons/IconEducation";

const featuresList = [
  "85% increase in customer satisfaction",
  "75% boost in user engagement",
  "60% faster market delivery",
  "50% drop in user abandonment rates",
  "2X higher conversion rates on platforms",
];

const industries = [
  {
    icon: <IconFinTech />,
    title: "FinTech",
    bgColor: "bg-[#878786]"
  },
  {
    icon: <IconHealthCare />,
    title: "Healthcare",
    bgColor: "bg-[#bdbfff]"
  },
  {
    icon: <IconEducation />,
    title: "Education",
    bgColor: "bg-[#e97680]"
  },
  {
    icon: <IconEcommerce />,
    title: "Ecommerce",
    bgColor: "bg-[#cabbed]"
  },
  {
    icon: <IconSocialMedia />,
    title: "Social Media",
    bgColor: "bg-[#f1ab93]"
  },
  {
    icon: <IconLogistics />,
    title: "Logistics",
    bgColor: "bg-[#9098e0]"
  },
  {
    icon: <IconRestaurant />,
    title: "Restaurant",
    bgColor: "bg-[#c17d40]"
  },
  {
    icon: <IconConstruction />,
    title: "Construction",
    bgColor: "bg-[#c0dffd]"
  }
];

const techStack = [
  {
    icon: <SiReact className="h-10 w-10 text-sky-500" />,
    name: "React.js",
    role: "Frontend",
  },
  {
    icon: <SiNextdotjs className="h-10 w-10 text-black dark:text-white" />,
    name: "Next.js",
    role: "Frontend",
  },
  {
    icon: <SiTailwindcss className="h-10 w-10 text-cyan-500" />,
    name: "Tailwind CSS",
    role: "Frontend",
  },
  {
    icon: <SiNodedotjs className="h-10 w-10 text-green-600" />,
    name: "Node.js",
    role: "Backend",
  },
  {
    icon: <SiExpress className="h-10 w-10 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend",
  },
  {
    icon: <SiMongodb className="h-10 w-10 text-green-700" />,
    name: "MongoDB",
    role: "Database",
  },
  {
    icon: <SiMysql className="h-10 w-10 text-blue-600" />,
    name: "MySQL",
    role: "Database",
  },
  {
    icon: <FaDatabase className="h-10 w-10 text-purple-600" />,
    name: "PostgreSQL",
    role: "Database",
  },
  {
    icon: <SiGithub className="h-10 w-10 text-gray-700 dark:text-white" />,
    name: "GitHub",
    role: "Other",
  },
  {
    icon: <FaServer className="h-10 w-10 text-orange-600" />,
    name: "REST APIs",
    role: "Other",
  },
];

const features = [
  {
    number: "01",
    title: "Modern Web Stack Expertise",
    description:
      "We specialize in React, Next.js, Node.js, Tailwind CSS, and other modern technologies to build high-performance web applications.",
  },
  {
    number: "02",
    title: "Custom Web Solutions",
    description:
      "From corporate websites to e-commerce platforms, we tailor every feature to meet your specific business goals and user needs.",
  },
  {
    number: "03",
    title: "Performance & SEO Optimization",
    description:
      "Our sites are fast, responsive, and SEO-ready—giving you higher visibility, engagement, and conversions from day one.",
  },
  {
    number: "04",
    title: "User-Centered Design",
    description:
      "We focus on intuitive UI/UX to ensure that every visitor has a smooth and engaging experience across all devices.",
  },
  {
    number: "05",
    title: "Robust Security Measures",
    description:
      "We implement best practices in security to protect your data and ensure compliance with industry standards.",
  },
];

const firstColumn = techStack.slice(0, 5);
const secondColumn = techStack.slice(5, 10);

const WebDevelopmentSection: React.FC = () => {
  return (
    <>
      {/* Top Section */}
      <section className="text-black mt-20 py-20 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Content */}
        <div className="max-w-2xl w-full">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            <span>WEB DEVELOPMENT</span>
            <br />
            <span>SERVICES</span>
          </h2>
          <p className="mt-6 text-gray-700 text-lg">
            Crafting fast, responsive, and user-friendly websites that drive
            results. We build scalable web solutions using the latest
            technologies tailored to your business needs.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">
            {[
              "SERVICES",
              "FRONTEND DEVELOPMENT",
              "BACKEND DEVELOPMENT",
              "FULL-STACK SOLUTIONS",
              "TECH STACK",
              "CMS & ECOMMERCE",
              "WHY CHOOSE US",
              "PORTFOLIO",
              "FAQ",
            ].map((label) => (
              <button
                key={label}
                className="px-4 py-2 bg-gray-200 rounded-full text-sm font-medium hover:bg-gray-300 transition"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Right Illustration Image */}
        <div className="w-full max-w-md">
          <Image
            src="/Web-Development.png" // ✅ Replace with your actual image path in public/
            alt="Web Development Illustration"
            width={500}
            height={500}
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 md:px-20 bg-gray-10 text-center">
        <h3 className="text-3xl font-semibold text-gray-900 mb-10">
          Our Web Development Impact
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-gray-800">
          {/* Stat 1 */}
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-4xl font-bold text-gray-900">50+</p>
            <p className="mt-2 text-lg">Projects Delivered</p>
          </div>

          {/* Stat 2 */}
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-4xl font-bold text-gray-900">98%</p>
            <p className="mt-2 text-lg">Client Satisfaction</p>
          </div>

          {/* Stat 3 */}
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-4xl font-bold text-gray-900">10+</p>
            <p className="mt-2 text-lg">Years of Experience</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-12 md:px-14 bg-white">
        <span className="text-sm font-bold uppercase tracking-wider bg-gray-200 px-2 py-1 rounded lg:ml-48">
          Our Features
        </span>
        <h2 className="text-4xl text-black mb-4 lg:ml-48">
          Building Web Experiences That Drive Results
        </h2>
        <p className="text-xl text-gray-600 mb-10 max-w-3xl lg:ml-48">
          From frontend finesse to backend power, our web development approach
          is designed to deliver fast, scalable, and user-focused digital
          solutions. Whether you're launching a startup or scaling an enterprise
          app, we ensure every feature aligns with your vision and goals.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[250px]">
          {features.map((feature, index) => {
            const layoutMap = [
              "col-span-2",
              "row-span-2 py-14",
              "col-span-1 ",
              "col-span-2 row-span-1",
              "row-span-1",
            ];
            const spanClass =
              layoutMap[index % layoutMap.length] || "col-span-1";

            return (
              <div
                key={index}
                className={`p-6 rounded-xl bg-gray-100 shadow-sm hover:shadow-md transition-all text-left ${spanClass}`}
              >
                <div className="mb-3">
                  <span className="text-xl font-bold border border-gray-300 bg-gray-100 rounded-full px-3.5 py-2">
                    {index + 1}
                  </span>
                  <h3 className="text-lg mt-4 font-semibold text-black">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-sm text-gray-500">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Industries We Cater to with Our Advanced Product
            </h2>
            <p className="text-gray-600 max-w-3xl">
              Being a leading digital product design company, we cater to
              industries across the horizon, offering advanced ideation services
              tailored to suit the requirements of each sector. Here are some of
              the industries we serve:
            </p>
          </div>

          {/* Cards Grid */}
          <div className="flex flex-wrap gap-6">
            {industries.map((item, index) => (
              <div
                key={index}
                className={cn("break-inside-avoid w-fit p-1 rounded-lg flex flex-col items-center text-center h-[9rem] w-[10rem] overflow-hidden self-start relative",item.bgColor)}
              >
                {item.icon}
                <h3 className="text-lg text-white mb-2 tracking-tight mt-auto">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12 md:px-14 bg-white">
        <div className=" mb-10">
          <span className="text-sm font-bold uppercase tracking-wider bg-gray-200 px-2 py-1 rounded">
            Tech Stack
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mt-3">
            Our Web Development Tech Stack
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl  text-base">
            We leverage a modern, efficient technology stack to build scalable,
            secure, and high-performance web applications — tailored to your
            business needs.
          </p>
        </div>
        <section className="bg-background my-20 relative">
          <div className="container z-10 mx-auto">
            <div className="flex flex-col gap-8 mt-10 overflow-hidden">
              {/* First row (scroll left → right) */}
              <TestimonialsRow testimonials={firstColumn} duration={20} />
              {/* Second row (scroll right → left) */}
              <TestimonialsRow testimonials={secondColumn} duration={25} />
            </div>
          </div>
        </section>
      </section>
      <IdeaCTA />
    </>
  );
};

export default WebDevelopmentSection;
