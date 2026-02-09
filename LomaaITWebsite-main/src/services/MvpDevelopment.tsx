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

// MVP Development impact stats
const featuresList = [
  "90% faster time-to-market",
  "Cost savings up to 70%",
  "4.8/5 average client rating",
  "Iterative releases for rapid feedback",
  "Seamless scaling post-launch",
];

// MVP Development industries served
const industries = [
  {
    icon: <FiSmartphone className="h-[20px] w-[20px] size={20} strokeWidth={2}" />,
    title: "Startups",
    description:
      "We help early-stage startups validate product ideas quickly and efficiently.",
  },
  {
    icon: <FiGrid className="h-[20px] w-[20px] size={20} strokeWidth={2}" />,
    title: "FinTech",
    description:
      "Build MVPs for finance apps with features like real-time payments, wallets, and analytics.",
  },
  {
    icon: <FiUserCheck className="h-[20px] w-[20px] size={20} strokeWidth={2}" />,
    title: "Healthcare",
    description:
      "Launch HIPAA-compliant MVPs including patient portals, e-prescriptions, and telehealth features.",
  },
  {
    icon: <FiUsers className=" h-[20px] w-[20px]  size={20} strokeWidth={2}" />,
    title: "EdTech",
    description:
      "Rapidly test education platforms, LMS systems, and content delivery MVPs.",
  },
  {
    icon: <FiLayout className="h-[20px] w-[20px]  size={20} strokeWidth={2}" />,
    title: "E-commerce",
    description:
      "Develop lean commerce platforms with essential cart, checkout, and product listing features.",
  },
  {
    icon: <FiEye className=" h-[20px] w-[20px] size={20} strokeWidth={2}" />,
    title: "SaaS Platforms",
    description:
      "Quickly prototype and launch SaaS dashboards with core analytics and billing logic.",
  },
  {
    icon: <FiPenTool className=" h-[20px] w-[20px]  size={20} strokeWidth={2}" />,
    title: "LegalTech",
    description:
      "Create MVPs for contract automation, document storage, and legal service marketplaces.",
  },
  {
    icon: <FiSmartphone className="h-[20px] w-[20px]  size={20} strokeWidth={2}" />,
    title: "On-Demand Apps",
    description:
      "From food delivery to ride-hailing, we build MVPs that test business models fast.",
  },
];

// Tech stack used in MVP Development
const techStack = [
  {
    icon: <PenTool className="h-[20px] w-[20px]  text-black-300" />,
    title: "Frontend Frameworks",
    description:
      "We use React, Next.js, and Vue for high-performance and scalable interfaces.",
  },
  {
    icon: <Palette className="h-[20px] w-[20px]  text-black-300" />,
    title: "Backend Technologies",
    description:
      "Our backend stack includes Node.js, Django, and Laravel to power MVP logic and APIs.",
  },
  {
    icon: <Eye className="h-[20px] w-[20px]  text-black-300" />,
    title: "Database & Storage",
    description:
      "Leverage PostgreSQL, MongoDB, Firebase, and Supabase for agile data modeling.",
  },
  {
    icon: <Layers className="h-[20px] w-[20px]  text-black-300" />,
    title: "DevOps & CI/CD",
    description:
      "We integrate GitHub Actions, Docker, and Vercel for automated deployment workflows.",
  },
  {
    icon: <Smartphone className="h-[20px] w-[20px] text-black-300" />,
    title: "Authentication & Security",
    description:
      "Secure apps using OAuth, JWT, and role-based access control from day one.",
  },
];

// MVP Features
const features = [
  {
    number: "01 ",
    title: "Idea Validation",
    description:
      "We translate ideas into wireframes and working prototypes that test user interest and feasibility.",
  },
  {
    number: "02",
    title: "Agile Development",
    description:
      "Use sprints and iterative releases to refine core functionality with real user feedback.",
  },
  {
    number: "03",
    title: "Lean Architecture",
    description:
      "We prioritize essential features to keep development fast, maintainable, and scalable.",
  },
  {
    number: "04",
    title: "Cross-Platform Build",
    description:
      "We deliver MVPs on web, iOS, and Android to maximize reach from the start.",
  },
  {
    number: "05",
    title: "Launch & Iterate",
    description:
      "Support for beta testing, analytics integration, and post-launch enhancements to scale efficiently.",
  },
];

export default function MvpDevelopmentSection() {
  return (
    <>
      {/* Hero Section */}
      <section className="text-black mt-20 py-20 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-2xl w-full">
          <h2 className="text-6xl font-bold tracking-tight md:text-6xl mt-2">
            <span>MVP</span>
            <br />
            <span>Development</span>
          </h2>
          <p className="text-xl font-light mt-2">
            Launch your product faster with our MVP development services. From discovery to deployment, we help bring your idea to life quickly and cost-effectively.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            {[
              "MVP STRATEGY",
              "TECH STACK",
              "COST & TIMELINE",
              "UI/UX DESIGN",
              "DEVELOPMENT",
              "QA TESTING",
              "GO TO MARKET",
              "STARTUP SUPPORT",
              "FAQ",
            ].map((label) => (
              <button
                key={label}
                className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block hover:bg-gray-300 transition"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full max-w-md">
          <Image
            src="/ui&ux.svg"
            alt="MVP Illustration"
            width={500}
            height={500}
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 md:px-20  text-center">
        <h3 className="font-semibold text-4xl md:text-4xl dark:text-white text-black tracking-tighter mb-2">
          Our MVP Launch Impact
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-gray-800">
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-6xl md:text-6xl lg:text-6xl font-bold mb-2 text-center">100+</p>
            <p className="text-sm text-muted-foreground text-center">MVPs Delivered</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-6xl md:text-6xl lg:text-6xl font-bold mb-2 text-center">4.8★</p>
            <p className="text-sm text-muted-foreground text-center">Startup Satisfaction</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-6xl md:text-6xl lg:text-6xl font-bold mb-2 text-center">90%</p>
            <p className="text-sm text-muted-foreground text-center">Validated with Users</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-12 md:px-14 bg-white">
        <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block lg:ml-48">
          MVP Features
        </span>
        <h4 className="font-semibold text-4xl md:text-4xl mt-2 dark:text-white text-black 
        lg:ml-48">
          Build Fast, Learn Faster
        </h4>
        <p className="text-md text-gray-600 mb-10 max-w-3xl lg:ml-48">
          We help startups and businesses bring ideas to market with lean, scalable, and user-ready MVPs.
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
                className={`p-6 rounded-xl bg-gray-100 shadow-sm hover:shadow-md transition-all text-left ${spanClass}`}
              >
                <div className="mb-3">
                  <span className="text-xl font-bold border border-gray-300 bg-gray-100 rounded-full px-3.5 py-2">
                    {index + 1}
                  </span>
                  <h3 className="text-sm mt-4 font-semibold text-black">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-sm text-gray-500">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Industries */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="font-semibold text-xl md:text-4xl mt-2 dark:text-white text-black mb-4">
              Who We Build MVPs For
            </h2>
            <p className="text-md text-neutral-500 max-w-2xl pb-4">
              From first-time founders to enterprise innovation teams, we enable fast and effective MVP launches tailored to your goals.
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
          <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block">
            Tech Stack
          </span>
          <h2 className="font-semibold text-xl md:text-4xl dark:text-white mt-3">
            MVP Development Toolkit
          </h2>
          <p className="text-md text-neutral-500 max-w-2xl pb-4">
            Our technology choices are designed to ship robust MVPs quickly and support scale later.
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
                <div className="mb-4">{item.icon}</div>
                <h3 className="font-semibold text-lg text-gray-800 mb-2">{item.title}</h3>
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
                Ready to validate your idea with an MVP?
              </h2>
              <p className="text-sm font-semibold mb-2">Here's what you'll gain:</p>
              <p className="text-xs text-gray-500 font-semibold mb-2">Proven results from real clients:</p>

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
                Start MVP Now
              </button>
            </div>
          </div>

          <div className="md:w-[42%] w-full h-full">
            <img
              src="/ui&uxdown.svg"
              alt="MVP Promo"
              className="w-full h-full object-cover md:rounded-r-xl"
            />
          </div>
        </div>
      </div>
    </>
  );
}
