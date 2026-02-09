"use client";

import React from "react";
import {
  Smartphone,
  Rocket,
  AppWindow,
  ShieldCheck,
  Cpu,
  Settings2,
} from "lucide-react";
import Image from "next/image";
import {
  FiSmartphone,
  FiActivity,
  FiUserCheck,
  FiShoppingBag,
  FiUsers,
  FiMapPin,
  FiBox,
  FiBriefcase,
  FiCheck,
} from "react-icons/fi";
import IdeaCTA from "@/components/views/LetsBuild";
import { TestimonialsRow } from "@/components/ui/testimonials-columns-1";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

// Import icons
import {
  SiReact,
  SiFlutter,
  SiFirebase,
  SiTailwindcss,
  SiExpress,
  SiNodedotjs,
  SiGithub,
  SiPrimevue,
  SiAngular,
  SiBootstrap,
  SiShadcnui,
  SiNestjs,
  SiNextdotjs,
  SiTypescript,
  SiPython,
  SiPhp,
  SiGo,
  SiGit,
  SiRust,
  SiCsdn,
  SiKotlin,
  SiSwift,
  SiDart,
  SiNuxtdotjs,
  SiSvelte,
  SiRedux,
  SiMaterialdesign,
  SiFastapi,
  SiDjango,
  SiFlask,
  SiLaravel,
  SiDotnet,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiMariadb,
  SiSqlite,
  SiOracle,
  SiRedis,
  SiAmazondynamodb,
  SiSupabase,
  SiAmazonapigateway,
  SiGooglecloud,
  SiVercel,
  SiNetlify,
  SiHeroku,
  SiDocker,
  SiKubernetes,
  SiGithubactions,
  SiJenkins,
  SiGitlab,
  SiBitbucket,
  SiNpm,
  SiYarn,
  SiPnpm,
  SiWebpack,
  SiBabel,
  SiEslint,
  SiPrettier,
  SiVite,
  SiRollupdotjs,
  SiJest,
  SiMocha,
  SiChai,
  SiCypress,
  SiFigma,
  SiAdobephotoshop,
  SiAdobe,
  SiAdobexd,
  SiSketch,
  SiCanva,
} from "react-icons/si";
import { FaLock, FaFingerprint, FaCloud, FaVuejs, FaJs, FaNodeJs, FaNpm } from "react-icons/fa";
import { MdStorage } from "react-icons/md";

// App performance stats
const featuresList = [
  "90% app store rating improvement",
  "3X faster app performance",
  "70% user retention boost",
  "40% drop in uninstall rates",
  "2.5X increase in app downloads",
];

// Industries served with mobile apps
const industries = [
  {
    icon: <FiSmartphone className="size={20} strokeWidth={2}" />,
    title: "Mobile Commerce",
    description:
      "Secure, smooth shopping apps with real-time sync, personalized offers, and easy checkout experiences.",
  },
  {
    icon: <FiActivity className="size={20} strokeWidth={2}" />,
    title: "Health & Fitness",
    description:
      "Fitness tracking, wellness dashboards, and wearable integrations for real-time health monitoring.",
  },
  {
    icon: <FiUserCheck className="size={20} strokeWidth={2}" />,
    title: "On-Demand Services",
    description:
      "Custom apps for taxi booking, food delivery, home services, and appointment-based businesses.",
  },
  {
    icon: <FiShoppingBag className="size={20} strokeWidth={2}" />,
    title: "Retail & Lifestyle",
    description:
      "AR-enabled shopping, loyalty apps, and personalized recommendations for lifestyle brands.",
  },
  {
    icon: <FiUsers className="size={20} strokeWidth={2}" />,
    title: "Social Networking",
    description:
      "Feature-rich apps with real-time chat, feeds, likes, stories, and content sharing tools.",
  },
  {
    icon: <FiMapPin className="size={20} strokeWidth={2}" />,
    title: "Travel & Hospitality",
    description:
      "Apps for travel bookings, local discovery, itinerary management, and hotel check-ins.",
  },
  {
    icon: <FiBox className="size={20} strokeWidth={2}" />,
    title: "Logistics & Delivery",
    description:
      "Fleet management, delivery tracking, and smart routing solutions on mobile.",
  },
  {
    icon: <FiBriefcase className="size={20} strokeWidth={2}" />,
    title: "Enterprise Solutions",
    description:
      "Internal apps for task management, HR, communication, and reporting—custom to your workflow.",
  }
];

// App dev tech stack
const techStack = [
  {
    icon: <SiReact className="h-10 w-10 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiFlutter className="h-10 w-10 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiFirebase className="h-10 w-10 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiTailwindcss className="h-10 w-10 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: <SiExpress className="h-10 w-10 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiNodedotjs className="h-10 w-10 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <FaFingerprint className="h-10 w-10 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <MdStorage className="h-10 w-10 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <FaLock className="h-10 w-10 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <FaCloud className="h-10 w-10 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
  {
    icon: <FaVuejs className="h-10 w-10 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiPrimevue className="h-10 w-10 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiAngular className="h-10 w-10 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiBootstrap className="h-10 w-10 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: <SiShadcnui className="h-10 w-10 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <FaJs className="h-10 w-10 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <FaNodeJs className="h-10 w-10 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <SiNestjs className="h-10 w-10 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <SiNextdotjs className="h-10 w-10 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <FaNpm className="h-10 w-10 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
  {
    icon: <SiTypescript className="h-10 w-10 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiPython className="h-10 w-10 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiPhp className="h-10 w-10 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiGo className="h-10 w-10 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: <SiGit className="h-10 w-10 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiGithub className="h-10 w-10 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiRust className="h-10 w-10 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <SiCsdn className="h-10 w-10 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <SiKotlin className="h-10 w-10 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <SiSwift className="h-10 w-10 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
  {
    icon: <SiDart className="h-10 w-10 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiNuxtdotjs className="h-10 w-10 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiSvelte className="h-10 w-10 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiRedux className="h-10 w-10 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: <SiMaterialdesign className="h-10 w-10 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiFastapi className="h-10 w-10 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiDjango className="h-10 w-10 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <SiFlask className="h-10 w-10 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <SiLaravel className="h-10 w-10 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <SiDotnet className="h-10 w-10 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
  {
    icon: <SiMongodb className="h-10 w-10 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiPostgresql className="h-10 w-10 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiMysql className="h-10 w-10 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiMariadb className="h-10 w-10 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: <SiSqlite className="h-10 w-10 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiOracle className="h-10 w-10 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiRedis className="h-10 w-10 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <SiAmazondynamodb className="h-10 w-10 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <SiFirebase className="h-10 w-10 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <SiSupabase className="h-10 w-10 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
  {
    icon: <SiAmazonapigateway className="h-10 w-10 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiGooglecloud className="h-10 w-10 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiVercel className="h-10 w-10 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiNetlify className="h-10 w-10 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: <SiHeroku className="h-10 w-10 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiDocker className="h-10 w-10 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiKubernetes className="h-10 w-10 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <SiGithubactions className="h-10 w-10 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <SiJenkins className="h-10 w-10 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <SiGitlab className="h-10 w-10 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
  {
    icon: <SiBitbucket className="h-10 w-10 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiNpm className="h-10 w-10 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiYarn className="h-10 w-10 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiPnpm className="h-10 w-10 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: <SiWebpack className="h-10 w-10 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiBabel className="h-10 w-10 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiEslint className="h-10 w-10 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <SiPrettier className="h-10 w-10 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <SiVite className="h-10 w-10 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <SiRollupdotjs className="h-10 w-10 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
  {
    icon: <SiJest className="h-10 w-10 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiMocha className="h-10 w-10 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiChai className="h-10 w-10 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiCypress className="h-10 w-10 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: <SiFigma className="h-10 w-10 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiAdobephotoshop className="h-10 w-10 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiAdobe className="h-10 w-10 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <SiAdobexd className="h-10 w-10 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <SiSketch className="h-10 w-10 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <SiCanva className="h-10 w-10 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
];

// App features
const features = [
  {
    number: "01",
    title: "Native & Cross-Platform Expertise",
    description:
      "We specialize in React Native and Flutter to deliver powerful apps across iOS and Android platforms.",
  },
  {
    number: "02",
    title: "Tailored Mobile Experiences",
    description:
      "Our apps are customized to your brand and user needs, focusing on smooth UX and strong engagement.",
  },
  {
    number: "03",
    title: "Optimized App Store Presence",
    description:
      "From performance tuning to metadata, we ensure your app ranks well and gets more downloads.",
  },
  {
    number: "04",
    title: "Third-Party Integration",
    description:
      "From payment gateways to push notifications and location tracking—we integrate it all seamlessly.",
  },
  {
    number: "05",
    title: "Real-Time Analytics & Crash Monitoring",
    description:
      "Track performance, usage trends, and crash logs to continuously optimize your app post-launch.",
  },
];

const firstColumn = techStack.slice(0, techStack.length/2);
const secondColumn = techStack.slice(techStack.length/2, techStack.length);

export default function AppDevelopmentSection() {
  return (
    <>
      {/* Hero Section */}
      <section className="text-black mt-20 py-20 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-2xl w-full">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            <span>MOBILE APP</span>
            <br />
            <span>DEVELOPMENT</span>
          </h2>
          <p className="mt-6 text-gray-700 text-lg">
            We craft high-performance mobile apps with seamless user experience
            and robust functionality. From concept to deployment, we ensure your
            app is scalable, secure, and success-ready.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            {[
              "APP SERVICES",
              "UI/UX DESIGN",
              "MOBILE DEVELOPMENT",
              "CROSS-PLATFORM",
              "TECH STACK",
              "APP INTEGRATIONS",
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

        <div className="w-full max-w-md">
          <Image
            src="/main.svg" // Replace with your mobile illustration
            alt="App Development Illustration"
            width={500}
            height={500}
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 md:px-20 bg-gray-10 text-center">
        <h3 className="text-3xl font-semibold text-gray-900 mb-10">
          Our App Development Impact
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-gray-800">
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-4xl font-bold text-gray-900">100+</p>
            <p className="mt-2 text-lg">Mobile Apps Delivered</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-4xl font-bold text-gray-900">4.9★</p>
            <p className="mt-2 text-lg">Average App Store Rating</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-4xl font-bold text-gray-900">95%</p>
            <p className="mt-2 text-lg">Client Retention Rate</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-12 md:px-14 bg-white">
        <span className="text-sm font-bold uppercase tracking-wider bg-gray-200 px-2 py-1 rounded lg:ml-48">
          App Features
        </span>
        <h2 className="text-4xl text-black mb-4 lg:ml-48">
          Building Mobile Experiences That Inspire Users
        </h2>
        <p className="text-xl text-gray-600 mb-10 max-w-3xl lg:ml-48">
          From concept to launch, we bring mobile ideas to life through
          intuitive design, top-tier performance, and tailored functionality
          that your users love.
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

      {/* Industries */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Industries We Serve with Our Mobile Solutions
            </h2>
            <p className="text-gray-600 max-w-3xl">
              As a leading mobile app development company, we build scalable
              mobile products for clients in every industry—empowering their
              digital future.
            </p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {industries.map((item, index) => (
              <div
                key={index}
                className="break-inside-avoid bg-gray-100 p-6 rounded-[5px]"
              >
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
          <span className="text-sm font-bold uppercase tracking-wider bg-gray-200 px-2 py-1 rounded">
            Tech Stack
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mt-3">
            Our App Development Tech Stack
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl text-base">
            We leverage cutting-edge technologies to build secure, fast, and
            feature-rich mobile apps for startups and enterprises.
          </p>
        </div>
        <section className="bg-background my-20 relative">
          <div className="container z-10 mx-auto">
            <div className="flex flex-col gap-8 mt-10 overflow-hidden">
              {/* First row (scroll left → right) */}
              <TestimonialsRow testimonials={firstColumn} duration={40} />
              {/* Second row (scroll right → left) */}
              <TestimonialsRow testimonials={secondColumn} duration={60} />
            </div>
          </div>
        </section>
      </section>
      <IdeaCTA />
    </>
  );
}
