"use client";

import React from "react";
import { Star, ShieldCheck, Palette, Settings2, Users2, Type } from "lucide-react";
import Image from "next/image";
import {
  FiServer,
  FiActivity,
  FiUserCheck,
  FiShoppingBag,
  FiUsers,
  FiMapPin,
  FiBox,
  FiBriefcase,
  FiCheck,
} from "react-icons/fi";

// Branding impact stats
const featuresList = [
  "100+ brands transformed",
  "5X engagement uplift",
  "60% faster go-to-market time",
  "90% client retention rate",
  "3X higher brand recall",
];

// Industries using Branding
const industries = [
  {
    icon: <FiServer className="size={20} strokeWidth={2}" />,
    title: "Consumer Goods",
    description:
      "Consistent visual language, storytelling, and packaging to resonate with your audience.",
  },
  {
    icon: <FiActivity className="size={20} strokeWidth={2}" />,
    title: "Healthcare & Wellness",
    description:
      "Trust-driven branding strategies tailored for regulated and sensitive sectors.",
  },
  {
    icon: <FiUserCheck className="size={20} strokeWidth={2}" />,
    title: "Startups & SaaS",
    description:
      "Branding from zero to one — strategy, tone, and assets to launch and scale confidently.",
  },
  {
    icon: <FiShoppingBag className="size={20} strokeWidth={2}" />,
    title: "Retail & Lifestyle",
    description:
      "Memorable brand assets that drive foot traffic, online sales, and brand loyalty.",
  },
  {
    icon: <FiUsers className="size={20} strokeWidth={2}" />,
    title: "Media & Entertainment",
    description:
      "Narrative branding, campaigns, and design that captivate and convert audiences.",
  },
  {
    icon: <FiMapPin className="size={20} strokeWidth={2}" />,
    title: "Travel & Hospitality",
    description:
      "Emotional storytelling, visual design, and experience-based branding for lasting impressions.",
  },
  {
    icon: <FiBox className="size={20} strokeWidth={2}" />,
    title: "Manufacturing",
    description:
      "Positioning and messaging to modernize traditional industries with clarity and trust.",
  },
  {
    icon: <FiBriefcase className="size={20} strokeWidth={2}" />,
    title: "Corporate & Enterprise",
    description:
      "Employer branding, identity refresh, and visual guidelines to stay relevant and strong.",
  },
];

// Branding strategy tools
const techStack = [
  {
    icon: <Users2 className="h-[20px] w-[20px] text-black-300" />,
    title: "Audience Research",
    description:
      "Understanding your market to craft targeted brand identities that resonate deeply.",
  },
  {
    icon: <Palette className="h-[20px] w-[20px] text-black-300" />,
    title: "Visual Identity Systems",
    description:
      "Logo design, typography, color schemes, and graphic systems for brand consistency.",
  },
  {
    icon: <Type className="h-[20px] w-[20px] text-black-300" />,
    title: "Messaging Frameworks",
    description:
      "Clear brand voice, tone, taglines, and storytelling to strengthen brand perception.",
  },
  {
    icon: <Settings2 className="h-[20px] w-[20px] text-black-300" />,
    title: "Brand Guidelines",
    description:
      "Scalable documentation for applying branding across digital and print mediums.",
  },
  {
    icon: <ShieldCheck className="h-[20px] w-[20px] text-black-300" />,
    title: "Reputation Management",
    description:
      "Tools and tactics for brand monitoring, sentiment tracking, and proactive storytelling.",
  },
];

// Branding services/features
const features = [
  {
    number: "01",
    title: "End-to-End Branding Strategy",
    description:
      "From brand discovery to launch—we build purpose-driven and emotionally resonant brands.",
  },
  {
    number: "02",
    title: "Brand Identity Design",
    description:
      "Creating logos, visual systems, and touchpoints that reflect your mission and values.",
  },
  {
    number: "03",
    title: "Brand Positioning & Voice",
    description:
      "Defining how your brand speaks and where it stands in the market, clearly and boldly.",
  },
  {
    number: "04",
    title: "Integrated Campaign Support",
    description:
      "Aligning creative assets and messaging for consistent presence across all channels.",
  },
  {
    number: "05",
    title: "Brand Management Systems",
    description:
      "Frameworks and tools to manage brand evolution, scalability, and stakeholder alignment.",
  },
];

export default function BrandingSection() {
  return (
    <>
      {/* Hero Section */}
      <section className="text-black mt-20 py-20 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-2xl w-full">
          <h2 className="text-2xl md:text-6xl font-bold leading-tight text-gray-900">
            <span>Branding</span>
            <br />
            <span>Excellence</span>
          </h2>
          <p className="mt-6 text-gray-700 text-md">
            Build bold, memorable brands with clarity, purpose, and consistency. We align every visual and verbal element with your identity.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            {[
              "BRAND STRATEGY",
              "IDENTITY DESIGN",
              "MESSAGING",
              "GUIDELINES",
              "REPUTATION MGMT",
              "CAMPAIGNS",
              "WHY CHOOSE US",
              "PORTFOLIO",
              "FAQ",
            ].map((label) => (
              <button
                key={label}
                className="px-2 py-1 bg-gray-100 rounded text-xs hover:bg-gray-300 transition"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full max-w-md">
          <Image
            src="/clouds.svg"
            alt="Branding Illustration"
            width={500}
            height={500}
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 md:px-20 bg-gray-10 text-center">
        <h3 className="text-4xl font-semibold text-gray-900 mb-10">
          Our Branding Impact
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-gray-800">
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-6xl font-bold text-gray-900">100+</p>
            <p className="mt-2 text-sm">Brands Revamped</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-6xl font-bold text-gray-900">5X</p>
            <p className="mt-2 text-sm">Higher Engagement</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-6xl font-bold text-gray-900">90%</p>
            <p className="mt-2 text-sm">Client Retention Rate</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-12 md:px-14 bg-white">
        <span className="text-xs uppercase tracking-wider bg-gray-200 px-2 py-1 rounded lg:ml-48">
          Branding Features
        </span>
        <h2 className="text-4xl font-semibold text-black my-3 lg:ml-48">
          Building Brands That People Remember
        </h2>
        <p className="text-md text-gray-600 mb-10 max-w-3xl lg:ml-48">
          We combine research, creativity, and strategy to build brands that stand out and connect emotionally with your audience.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[250px]">
          {features.map((feature, index) => {
            const layoutMap = [
              "col-span-2",
              "row-span-2  py-14",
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
                  <span className="text-md border h-[20px] w-[20px] border-gray-300 bg-gray-100 rounded-full px-3.5 py-2">
                    {index + 1}
                  </span>
                  <h3 className="text-sm mt-4 text-black">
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
            <h2 className="text-4xl font-semibold text-gray-900 mb-4">
              Industries Transformed by Our Branding
            </h2>
            <p className="text-md text-gray-600 max-w-3xl">
              From new ventures to global companies, our branding services shape unique identities across industries.
            </p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {industries.map((item, index) => (
              <div key={index} className="break-inside-avoid bg-gray-100 p-6 rounded-[5px]">
                <div className="text-xl mb-4">{item.icon}</div>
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
          <span className="text-xs uppercase tracking-wider bg-gray-200 px-2 py-1 rounded">
            Brand Toolkit
          </span>
          <h2 className="text-4xl font-semibold text-gray-900 mt-3">
            Our Branding Strategy & Tools
          </h2>
          <p className="text-md text-gray-600 mt-4 max-w-2xl text-base">
            We use design thinking, customer insights, and proven frameworks to deliver brands that captivate and convert.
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
                <div className="text-sm mb-4">{item.icon}</div>
                <h3 className="text-sm text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <div className="bg-white min-h-screen flex items-center justify-center px-4">
        <div className="max-w-7xl w-full rounded-xl overflow-hidden flex flex-col md:flex-row border h-[400px]">
          <div className="bg-gray-100 text-black md:w-[58%] w-full flex items-center justify-center p-8">
            <div className="max-w-lg">
              <h2 className="text-xl md:text-2xl font-semibold leading-snug mb-2">
                Ready to elevate your brand presence?
              </h2>
              <p className="text-sm font-semibold mb-2">Here’s what you can expect:</p>
              <p className="text-xs text-gray-500 font-semibold mb-2">Results that speak for themselves:</p>

              <ul className="space-y-2 mb-5 text-sm">
                {featuresList.map((item, index) => (
                  <li key={index} className="text-md flex items-start">
                    <div className="bg-[#1a73e8] text-white p-1 rounded-full mr-2 mt-0.5">
                      <FiCheck size={12} />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button className="bg-[#1a73e8] hover:bg-blue-700 text-white px-5 py-1.5 rounded-md text-sm">
                Let’s Build Your Brand
              </button>
            </div>
          </div>

          <div className="md:w-[42%] w-full h-full">
            <img
              src="/app.svg"
              alt="Branding Promotion"
              className="w-full h-full object-cover md:rounded-r-xl"
            />
          </div>
        </div>
      </div>
    </>
  );
}