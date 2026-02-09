"use client";

import React from "react";
import { Server, ShieldCheck, Cpu, Settings2, Cloud, Code2 } from "lucide-react";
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

// DevOps impact stats
const featuresList = [
  "99.9% uptime guarantee",
  "4X faster deployment cycles",
  "60% reduction in infrastructure cost",
  "80% faster incident recovery",
  "2X improvement in scalability",
];

// Industries using DevOps
const industries = [
  {
    icon: <FiServer className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "E-commerce & SaaS",
    description:
      "Scalable cloud infrastructure and CI/CD pipelines for fast feature releases and minimal downtime.",
  },
  {
    icon: <FiActivity className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "Healthcare & Life Sciences",
    description:
      "HIPAA-compliant cloud solutions, secure access, and automated monitoring for mission-critical services.",
  },
  {
    icon: <FiUserCheck className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "Startups & Fintech",
    description:
      "Containerized deployments, microservices, and CI/CD pipelines for agile development workflows.",
  },
  {
    icon: <FiShoppingBag className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "Retail & FMCG",
    description:
      "Cloud-native tools to handle seasonal traffic spikes, inventory sync, and secure transactions.",
  },
  {
    icon: <FiUsers className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "Media & Entertainment",
    description:
      "Streaming-optimized cloud services, real-time analytics, and secure content delivery.",
  },
  {
    icon: <FiMapPin className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "Logistics & Supply Chain",
    description:
      "Automated deployments and API-driven systems for real-time tracking and optimization.",
  },
  {
    icon: <FiBox className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "Manufacturing",
    description:
      "IoT integration, predictive maintenance, and edge computing for smart factory systems.",
  },
  {
    icon: <FiBriefcase className="size={20} strokeWidth={2} h-[20px] w-[20px]" />,
    title: "Enterprise IT",
    description:
      "Infrastructure-as-code, secure cloud environments, and DevOps automation at scale.",
  },
];

// DevOps tech stack
const techStack = [
  {
    icon: <Cloud className="h-6 w-6 text-black-300 h-[20px] w-[20px]" />,
    title: "Cloud Platforms",
    description:
      "AWS, Azure, GCP for scalable, cost-efficient, and globally distributed deployments.",
  },
  {
    icon: <Cpu className="h-6 w-6 text-black-300 h-[20px] w-[20px]" />,
    title: "Infrastructure as Code",
    description:
      "Terraform, CloudFormation, and Pulumi to manage infrastructure in a repeatable way.",
  },
  {
    icon: <Code2 className="h-6 w-6 text-black-300 h-[20px] w-[20px]" />,
    title: "CI/CD Pipelines",
    description:
      "Jenkins, GitHub Actions, GitLab CI for automated testing, building, and deployment workflows.",
  },
  {
    icon: <Settings2 className="h-6 w-6 text-black-300 h-[20px] w-[20px]" />,
    title: "Monitoring & Logging",
    description:
      "Prometheus, Grafana, ELK stack, and Datadog for real-time observability and incident response.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-black-300 h-[20px] w-[20px]" />,
    title: "Security & Compliance",
    description:
      "Identity management, firewalls, policy enforcement, and regular audits for secure cloud ops.",
  },
];

// Features of Cloud & DevOps services
const features = [
  {
    number: "01",
    title: "End-to-End Cloud Expertise",
    description:
      "From migration to operations—we deliver secure, scalable, and high-performance cloud environments.",
  },
  {
    number: "02",
    title: "Tailored DevOps Workflows",
    description:
      "CI/CD pipelines, container orchestration, and automation to streamline your software delivery.",
  },
  {
    number: "03",
    title: "High Availability Systems",
    description:
      "Designing systems for redundancy, failover, and uptime—meeting your mission-critical needs.",
  },
  {
    number: "04",
    title: "Toolchain Integration",
    description:
      "From Git to Kubernetes, we integrate tools that boost efficiency and enhance developer experience.",
  },
  {
    number: "05",
    title: "24/7 Monitoring & Incident Management",
    description:
      "Automated alerts, log analysis, and health dashboards to proactively monitor systems.",
  },
];

export default function CloudDevOpsSection() {
  return (
    <>
      {/* Hero Section */}
      <section className="text-black mt-20 py-20 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-2xl w-full">
          <h2 className="text-2xl font-bold tracking-tight md:text-6xl">
            <span>Cloud & Devops</span>
            <br />
            <span>Solutions</span>
          </h2>
          <p className="text-xl font-light mt-5">
            Empower your software delivery with robust cloud architectures and modern DevOps practices. From automation to observability, we’ve got your operations covered.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            {[
              "CLOUD SERVICES",
              "CI/CD AUTOMATION",
              "IAC & MONITORING",
              "PLATFORM ENGINEERING",
              "DEVOPS TOOLCHAIN",
              "SECURITY & COMPLIANCE",
              "WHY CHOOSE US",
              "PORTFOLIO",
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
            src="/clouds.svg"
            alt="Cloud DevOps Illustration"
            width={500}
            height={500}
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 md:px-20 bg-gray-10 text-center">
        <h3 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2">
          Our DevOps Impact
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10  ">
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-center">150+</p>
            <p className="text-sm text-muted-foreground text-center">Deployments Automated</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-center">99.99%</p>
            <p className="text-sm text-muted-foreground text-center">System Uptime Achieved</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-center">90%</p>
            <p className="text-sm text-muted-foreground text-center">Cost Optimization for Clients</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-12 md:px-14 bg-white">
        <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight lg:ml-48 ">
          Cloud & DevOps Features
        </span>
        <h2 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter my-4 lg:ml-48">
          Delivering Infrastructure That Powers Innovation
        </h2>
        <p className="text-md text-neutral-500 max-w-2xl mx-auto pb-4 lg:ml-48">
          Our expert team helps businesses scale with secure, automated, and cost-effective cloud and DevOps practices that ensure system reliability and speed.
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
              Industries Empowered by Our DevOps Services
            </h2>
            <p className="text-md text-neutral-500 max-w-2xl pb-4 ">
              From startups to enterprises, we modernize IT infrastructure and development workflows across all sectors to help them scale faster and safer.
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
          <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight ">
            Tech Stack
          </span>
          <h2 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter my-3">
            Our Cloud & DevOps Tech Stack
          </h2>
          <p className="text-md text-neutral-500 max-w-2xl pb-4">
            We use industry-standard tools and technologies to ensure resilient, scalable, and observable DevOps pipelines and cloud systems.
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

      {/* CTA */}
      <div className="bg-white min-h-screen flex items-center justify-center px-4">
        <div className="max-w-7xl w-full rounded-xl overflow-hidden flex flex-col md:flex-row border h-[400px]">
          <div className="bg-gray-100 text-black md:w-[58%] w-full flex items-center justify-center p-8">
            <div className="max-w-lg">
              <h2 className="text-xl md:text-2xl font-bold leading-snug mb-2">
                Ready to modernize your infrastructure and workflow?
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
                Let’s Get Started
              </button>
            </div>
          </div>

          <div className="md:w-[42%] w-full h-full">
            <img
              src="/app.svg"
              alt="Cloud DevOps Promo"
              className="w-full h-full object-cover md:rounded-r-xl"
            />
          </div>
        </div>
      </div>
    </>
  );
}