"use client";

import React from "react";
import { Brush, Palette, Layers, Eye, PenTool, Smartphone } from "lucide-react";
import Image from "next/image";
import {
  FiPenTool,
  FiEye,
  FiUsers,
  FiLayout,
  FiSmartphone,
  FiCheck,
  FiGrid,
  FiUserCheck,
} from "react-icons/fi";

// UI/UX design stats
const featuresList = [
  "95% user satisfaction rate",
  "2X faster design iterations",
  "80% improved user engagement",
  "50% reduction in user errors",
  "3X increase in conversion rates",
];

// Industries served with UI/UX design
const industries = [
  {
    icon: <FiSmartphone className="size={20} h-[20px] w-[20px] strokeWidth={2}" />,
    title: "Mobile Apps",
    description:
      "Intuitive, user-friendly designs for iOS and Android apps with seamless navigation and stunning visuals.",
  },
  {
    icon: <FiGrid className="size={20} h-[20px] w-[20px] strokeWidth={2}" />,
    title: "Web Platforms",
    description:
      "Responsive, accessible web interfaces optimized for usability and cross-device compatibility.",
  },
  {
    icon: <FiUserCheck className="size={20} h-[20px] w-[20px] strokeWidth={2}" />,
    title: "SaaS Products",
    description:
      "Streamlined dashboards and workflows designed to enhance productivity and user adoption.",
  },
  {
    icon: <FiUsers className="size={20} h-[20px] w-[20px] strokeWidth={2}" />,
    title: "E-Commerce",
    description:
      "Engaging, conversion-focused designs with intuitive product browsing and checkout flows.",
  },
  {
    icon: <FiLayout className="size={20} h-[20px] w-[20px] strokeWidth={2}" />,
    title: "Enterprise Software",
    description:
      "Complex systems simplified with clean, efficient interfaces tailored to business needs.",
  },
  {
    icon: <FiEye className="size={20} h-[20px] w-[20px] strokeWidth={2}" />,
    title: "AR/VR Experiences",
    description:
      "Immersive, user-centric designs for augmented and virtual reality applications.",
  },
  {
    icon: <FiPenTool className="size={20} h-[20px] w-[20px] strokeWidth={2}" />,
    title: "Gaming Interfaces",
    description:
      "Dynamic, visually striking UI designs for engaging gaming experiences across platforms.",
  },
  {
    icon: <FiSmartphone className="size={20} h-[20px] w-[20px] strokeWidth={2}" />,
    title: "Wearable Tech",
    description:
      "Minimalist, glanceable designs optimized for smartwatches and wearable devices.",
  },
];

// UI/UX design tech stack
const techStack = [
  {
    icon: <PenTool className="h-6 w-6 h-[20px] w-[20px] text-black-300" />,
    title: "Design Tools",
    description:
      "We use industry-standard tools like Figma, Sketch, and Adobe XD to design high-fidelity UI mockups, wireframes, and interactive components that streamline collaboration between designers and stakeholders.",
  },
  {
    icon: <Palette className="h-6 w-6 h-[20px] w-[20px] text-black-300" />,
    title: "Design Systems",
    description:
      "Our team builds and maintains custom design systems with reusable components, typography, spacing, and color palettes that ensure brand consistency and scalability across all digital platforms.",
  },
  {
    icon: <Eye className="h-6 w-6 h-[20px] w-[20px] text-black-300" />,
    title: "User Research",
    description:
      "We conduct usability testing, interviews, surveys, and analyze heatmaps with tools like Hotjar and Google Analytics to understand user behavior and craft experiences that truly meet their needs.",
  },
  {
    icon: <Layers className="h-6 w-6 nh-[20px] w-[20px] text-black-300" />,
    title: "Prototyping",
    description:
      "We develop interactive, clickable prototypes using InVision, Framer, and Figma, allowing clients and users to experience real flows, validate functionality, and provide feedback early in the design process.",
  },
  {
    icon: <Smartphone className=" h-[20px] w-[20px] text-black-300" />,
    title: "Responsive Design",
    description:
      "Using Tailwind CSS and Bootstrap, we ensure every interface is fully responsive, delivering seamless user experiences across mobile, tablet, and desktop devices with pixel-perfect precision.",
  },
];

// UI/UX design features
const features = [
  {
    number: "01",
    title: "User-Centered Design",
    description:
      "We prioritize the needs, behaviors, and goals of real users. Our research-led approach ensures intuitive and delightful digital experiences that drive engagement and satisfaction.",
  },
  {
    number: "02",
    title: "Rapid Prototyping",
    description:
      "We build quick, interactive prototypes using tools like Figma and Framer to test functionality, gather feedback, and validate ideas—well before any development begins.",
  },
  {
    number: "03",
    title: "Accessible Interfaces",
    description:
      "Our UI designs follow WCAG 2.1 standards, ensuring inclusivity for users with disabilities. From color contrast to screen reader support, accessibility is built into every screen.",
  },
  {
    number: "04",
    title: "Seamless Handoff",
    description:
      "We ensure design-to-development harmony with well-organized design files, developer notes, and exportable assets using Figma’s Dev Mode and Zeplin integration.",
  },
  {
    number: "05",
    title: "Iterative Testing",
    description:
      "Using usability testing, A/B tests, and heatmaps, we continuously refine designs post-launch to improve user flow, reduce friction, and boost conversion rates.",
  },
];

export default function UIDesignSection() {
  return (
    <>
      {/* Hero Section */}
      <section className="text-black mt-20 py-20 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-2xl w-full">
          <h2 className="text-2xl md:text-6xl font-bold tracking-tight text-gray-900">
            <span>UI/UX</span>
            <br />
            <span>Design</span>
          </h2>
          <p className="mt-2 text-xl font-light">
            We create intuitive, user-focused designs that elevate user experiences and drive engagement. From wireframes to pixel-perfect interfaces, we ensure your product is both beautiful and functional.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            {[
              "UI/UX SERVICES",
              "DESIGN PROCESS",
              "USER RESEARCH",
              "PROTOTYPING",
              "DESIGN SYSTEMS",
              "ACCESSIBILITY",
              "WHY CHOOSE US",
              "PORTFOLIO",
              "FAQ",
            ].map((label) => (
              <button
                key={label}
                className="px-[6px] py-1 bg-gray-100 rounded text-xs font-medium hover:bg-gray-300 transition"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full max-w-md">
          <Image
            src="/ui&ux.svg" // Replace with your UI/UX illustration
            alt="UI/UX Design Illustration"
            width={500}
            height={500}
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 md:px-20 text-center">
        <h3 className="text-xl md:text-4xl font-semibold dark:text-white text-black tracking-tighter mb-2">
          Our UI/UX Design Impact
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-gray-800">
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-center">200+</p>
            <p className="t-centext-sm text-muted-foreground texter">Design Projects Delivered</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-center">4.8★</p>
            <p className="t-centext-sm text-muted-foreground texter">Average Client Rating</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-center">90%</p>
            <p className="t-centext-sm text-muted-foreground texter">Client Retention Rate</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-12 md:px-14 bg-white">
        <span className="text-xs tracking-tignt bg-gray-100 px-[6px] py-1 rounded lg:ml-48">
          Design Features
        </span>
        <h2 className="text-xl font-semibold md:text-4xl dark:text-white text:black mb-4 lg:ml-48 mt-2 tracking-tight">
          Crafting User Experiences that Delight
        </h2>
        <p className="text-md text-neutral-500 mb-10 max-w-2xl lg:ml-48">
          From research to final design, we create intuitive, engaging interfaces that resonate with users and align with your brand.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[250px]">
          {features.map((feature, index) => {
            const layoutMap = [
              "col-span-2",
              "row-span-2 py-14",
              "col-span-1",
              "col-span-2 row-span-1",
              "row-span-1",
            ];
            const spanClass = layoutMap[index % layoutMap.length] || "col-span-1";
            return (
              <div
                key={index}
                className={`p-6 rounded-xl bg-gray-100 shadow-sm hover:shadow-md t
ransition-all text-left ${spanClass}`}
              >
                <div className="mb-3">
                  <span className="text-sm border border-gray-300 bg-gray-100 rounded-full px-3.5 py-2">
                    {index + 1}
                  </span>
                  <h3 className="text-sm mt-4 text-[#050505e0] mb-2">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-[#0000008f] text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Industries */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-xl md:text-4xl font-semibold text-black tracking-tight mb-4">
              Industries We Serve with UI/UX Design
            </h2>
            <p className="text-md text-neutral-500 max-w-2xl">
              As a leading UI/UX design agency, we create user-focused designs for clients across industries, ensuring seamless and delightful experiences.
            </p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {industries.map((item, index) => (
              <div key={index} className="break-inside-avoid bg-gray-100 p-6 rounded-[5px]">
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-sm text-black mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="px-6 py-12 md:px-14 bg-white">
        <div className="mb-10">
          <span className="text-xs tracking-tight bg-gray-100 px-[6px] py-1 rounded">
            Tech Stack
          </span>
          <h2 className="text-xl font-semibold md:text-4xl dark:text-white text-black tracking-tighter mt-3">
            Our UI/UX Design Tech Stack
          </h2>
          <p className="text-neutral-500 mt-4 max-w-2xl text-md">
            We use industry-leading tools and methodologies to craft intuitive, scalable, and visually stunning designs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[200px] gap-6">
          {techStack.map((item, index) => {
            const spanMap = ["col-span-1", "row-span-1", "row-span-2", "row-span-1", "col-span-1 row-span-1"];
            const spanClass = spanMap[index % spanMap.length] || "col-span-1";

            return (
              <div
                key={index}
                className={`bg-gray-100 p-6 rounded-xl shadow-sm hover:shadow-md transition-all ${spanClass}`}
              >
                <div className="mb-4 text-black">{item.icon}</div>
                <h3 className="text-sm text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Call to Action */}
      <div className="bg-white min-h-screen flex items-center justify-center px-4">
        <div className="max-w-7xl w-full rounded-xl overflow-hidden flex flex-col md:flex-row border h-[400px]">
          <div className="bg-gray-100 text-black md:w-[58%] w-full flex items-center justify-center p-8">
            <div className="max-w-lg">
              <h2 className="text-xl md:text-2xl font-bold leading-snug mb-2">
                Ready to elevate your user experience with stunning designs?
              </h2>
              <p className="text-sm font-semibold mb-2">Here’s what you can expect:</p>
              <p className="text-xs text-gray-500 font-semibold mb-2">Results that speak for themselves:</p>

              <ul className="space-y-2 mb-5 text-sm">
                {featuresList.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="bg-[#1a73e8] text-white p-1 rounded-full mr-2 mt-0.5">
                      <FiCheck size={12} />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button className="bg-[#1a73e8] hover:bg-blue-700 text-white px-5 py-1.5 rounded-md text-sm">
                Start Designing Now
              </button>
            </div>
          </div>

          <div className="md:w-[42%] w-full h-full">
            <img
              src="/ui&uxdown.svg"
              alt="UI/UX Design Promo"
              className="w-full h-full object-cover md:rounded-r-xl"
            />
          </div>
        </div>
      </div>
    </>
  );
}