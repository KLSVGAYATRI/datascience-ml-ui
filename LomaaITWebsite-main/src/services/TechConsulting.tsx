"use client";

import React from "react";
import { CheckCircle, Bug, Search, ShieldCheck, BarChart, Clipboard } from "lucide-react";
import Image from "next/image";
import {
  FiCheckCircle,
  FiSearch,
  FiShield,
  FiBarChart,
  FiClipboard,
  FiCheck,
  FiCode,
  FiMonitor,
} from "react-icons/fi";

// Tech Consulting impact stats
const featuresList = [
  "99% risk mitigation rate",
  "2X faster go-to-market",
  "85% improvement in system efficiency",
  "60% reduction in tech debt",
  "4X ROI from audit-driven recommendations",
];

// Industries served with Tech Consulting
const industries = [
  {
    icon: <FiCheckCircle className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "Mobile-First Enterprises",
    description:
      "Strategic advisory for scalable mobile infrastructures, platform optimization, and cloud-native integrations.",
  },
  {
    icon: <FiMonitor className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "Web & Digital Platforms",
    description:
      "Technical due diligence, architectural reviews, and modernization roadmaps for web ecosystems.",
  },
  {
    icon: <FiShield className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "SaaS Companies",
    description:
      "Scalability audits, security posture assessments, and reliability enhancements for cloud platforms.",
  },
  {
    icon: <FiBarChart className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "E-Commerce",
    description:
      "Infrastructure scalability, payment security audits, and performance optimization during peak traffic.",
  },
  {
    icon: <FiClipboard className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "Enterprise Systems",
    description:
      "Gap analysis, system redesign, and integration audits across ERP, CRM, and legacy stacks.",
  },
  {
    icon: <FiSearch className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "AR/VR Startups",
    description:
      "Technology feasibility studies, real-time data handling audits, and device compatibility evaluations.",
  },
  {
    icon: <FiCode className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "Gaming Platforms",
    description:
      "Code audits, latency diagnostics, architecture design, and scalability consultation.",
  },
  {
    icon: <FiCheckCircle className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "Wearable Tech",
    description:
      "Connectivity audits, firmware assessments, and real-time sync reliability evaluations.",
  },
];

const techStack = [
  {
    icon: <CheckCircle className="h-6 w-6 text-black-300 h-[20px] w-[20px]" />,
    title: "Architecture Audits",
    description:
      "Review monolithic and microservices architectures for scalability, fault tolerance, and future-readiness.",
  },
  {
    icon: <Bug className="h-6 w-6 text-black-300 h-[20px] w-[20px]" />,
    title: "Risk & Compliance",
    description:
      "Evaluate regulatory adherence (GDPR, SOC2), identify gaps, and align systems with enterprise governance models.",
  },
  {
    icon: <Search className="h-6 w-6 text-black-300 h-[20px] w-[20px]" />,
    title: "Performance Reviews",
    description:
      "Analyze bottlenecks, conduct stress/load profiling, and provide actionable tuning recommendations.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-black-300 h-[20px] w-[20px]" />,
    title: "Security Audits",
    description:
      "Identify vulnerabilities through VAPT, OWASP assessments, and implement security hardening protocols.",
  },
  {
    icon: <BarChart className="h-6 w-6 text-black-300 h-[20px] w-[20px]" />,
    title: "Reporting & Roadmaps",
    description:
      "Deliver in-depth audit reports with prioritized action plans, technology roadmaps, and modernization strategies.",
  },
];

const features = [
  {
    number: "01",
    title: "Comprehensive Tech Audits",
    description:
      "End-to-end assessment of infrastructure, codebase, APIs, DevOps, and integrations — delivering an actionable risk mitigation and optimization blueprint.",
  },
  {
    number: "02",
    title: "Balanced Advisory Approach",
    description:
      "Blend of strategic consulting with hands-on technical guidance — ensuring both business and engineering alignment.",
  },
  {
    number: "03",
    title: "Security & Governance Focus",
    description:
      "We help enterprises meet global security and compliance mandates including ISO, HIPAA, PCI-DSS, and SOC 2.",
  },
  {
    number: "04",
    title: "Scalability & Performance Engineering",
    description:
      "Architectural and infrastructure consulting to ensure platforms scale efficiently under rapid growth or load spikes.",
  },
  {
    number: "05",
    title: "DevOps & CI/CD Optimization",
    description:
      "Integrate best practices into CI/CD pipelines, streamline delivery workflows, and ensure continuous delivery efficiency.",
  },
];

export default function TechConsultingSection() {
  return (
    <>
      {/* Hero Section */}
      <section className="text-black mt-20 py-20 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-2xl w-full">
          <h2 className="text-2xl font-bold tracking-tight md:text-6xl">
            <span>Tech</span>
            <br />
            <span>Consulting & Audit</span>
          </h2>
          <p className="text-xl font-light mt-5">
            We help organizations transform their digital landscape through deep technical audits and strategic consulting. Discover insights, reduce risks, and align technology with business goals.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            {[
              "TECH STRATEGY",
              "INFRASTRUCTURE AUDIT",
              "CODE REVIEW",
              "SECURITY ANALYSIS",
              "COMPLIANCE SUPPORT",
              "PERFORMANCE AUDIT",
              "WHY CHOOSE US",
              "CASE STUDIES",
              "FAQ",
            ].map((label) => (
              <button
                key={label}
                className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full max-w-md">
          <Image
            src="/testinghome.svg"
            alt="Tech Consulting Illustration"
            width={500}
            height={500}
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 md:px-20 bg-gray-50 text-center">
        <h3 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2">
          Our Tech Consulting Impact
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 ">
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-center">100+</p>
            <p className="text-sm text-muted-foreground text-center">Audits & Advisory Projects</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-center">4.9★</p>
            <p className="text-sm text-muted-foreground text-center">Client Satisfaction Rating</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-center">95%</p>
            <p className="text-sm text-muted-foreground text-center">Strategic Implementation Rate</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-12 md:px-14 bg-white">
        <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight lg:ml-48">
          Consulting Features
        </span>
        <h2 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter my-4 lg:ml-48">
          Driving Innovation with Strategic Insights
        </h2>
        <p className="text-md text-neutral-500 max-w-2xl pb-4 lg:ml-48">
          From architecture reviews to regulatory alignment, we help you future-proof your digital transformation journey.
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
                  <span className="text-md border border-gray-300 bg-gray-100 rounded-full px-3.5 py-2">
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
            <h2 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-4">
              Industries We Support with Tech Consulting
            </h2>
            <p className="text-md text-neutral-500 max-w-2xl pb-4">
              We bring deep technology expertise and industry knowledge to help clients across domains achieve tech excellence and compliance.
            </p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {industries.map((item, index) => (
              <div key={index} className="break-inside-avoid bg-gray-100 p-6 rounded-[5px]">
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-sm text-[#050505e0] mb-2">{item.title}</h3>
                <p className="text-[#0000008f] text-sm leading-relaxed flex-grow">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="px-6 py-12 md:px-14 bg-white">
        <div className="mb-10">
          <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight">
            Tech Stack
          </span>
          <h2 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter my-3">
            Tools & Frameworks We Leverage
          </h2>
          <p className="text-md text-neutral-500 max-w-2xl pb-4">
            We use advanced tooling to uncover insights, analyze systems, and recommend the right technology strategies.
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
                <h3 className="text-sm text-[#050505e0] mb-2">{item.title}</h3>
                <p className="text-[#0000008f] text-sm leading-relaxed flex-grow">{item.description}</p>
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
                Need a technology partner to audit and scale your systems?
              </h2>
              <p className="text-sm font-semibold mb-2">Here's what you gain:</p>
              <p className="text-xs text-gray-500 font-semibold mb-2">Tangible, data-backed results:</p>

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
                Request Audit Today
              </button>
            </div>
          </div>

          <div className="md:w-[42%] w-full h-full">
            <img
              src="/testingcards.svg"
              alt="Tech Consulting Promo"
              className="w-full h-full object-cover md:rounded-r-xl"
            />
          </div>
        </div>
      </div>
    </>
  );
}