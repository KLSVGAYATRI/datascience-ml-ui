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

// BPO/KPO impact stats
const featuresList = [
  "98% process accuracy rate",
  "3X faster turnaround time",
  "85% client satisfaction improvement",
  "60% reduction in operational costs",
  "4X increase in business scalability",
];

// Industries served with BPO/KPO
const industries = [
  {
    icon: <FiSmartphone className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "Customer Support",
    description:
      "24/7 multi-channel customer service solutions to enhance customer satisfaction and retention.",
  },
  {
    icon: <FiGrid className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "Finance & Accounting",
    description:
      "Accurate and timely bookkeeping, payroll, and financial analysis services for enterprises.",
  },
  {
    icon: <FiUserCheck className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "Healthcare BPO",
    description:
      "Medical billing, coding, and insurance processing that comply with industry standards.",
  },
  {
    icon: <FiUsers className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "HR & Recruitment",
    description:
      "Outsourced talent acquisition, onboarding, and employee support services for HR efficiency.",
  },
  {
    icon: <FiLayout className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "IT & Tech Support",
    description:
      "Tier 1 & 2 technical support for software, infrastructure, and cloud-based platforms.",
  },
  {
    icon: <FiEye className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "Market Research (KPO)",
    description:
      "In-depth analytics and research services to provide data-driven insights and forecasts.",
  },
  {
    icon: <FiPenTool className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "Legal Process Outsourcing",
    description:
      "Contract drafting, legal research, and compliance services performed by legal professionals.",
  },
  {
    icon: <FiSmartphone className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "E-commerce Management",
    description:
      "End-to-end management of online stores including listing, order processing, and customer care.",
  },
];

// Tech stack used in BPO/KPO operations
const techStack = [
  {
    icon: <PenTool className="w-[20px] h-[20px]  text-black-300" />,
    title: "Automation Tools",
    description:
      "We use tools like UiPath, Blue Prism, and Automation Anywhere to streamline repetitive tasks and enhance process efficiency.",
  },
  {
    icon: <Palette className="w-[20px] h-[20px]  text-black-300" />,
    title: "CRM Platforms",
    description:
      "Our operations integrate with leading CRMs like Salesforce, Zoho, and HubSpot to manage customer interactions and data effectively.",
  },
  {
    icon: <Eye className="w-[20px] h-[20px]  text-black-300" />,
    title: "Data Analytics",
    description:
      "Using tools like Power BI, Tableau, and Google Data Studio, we deliver meaningful insights and reporting to drive decision-making.",
  },
  {
    icon: <Layers className="w-[20px] h-[20px]  text-black-300" />,
    title: "Communication Systems",
    description:
      "Our agents operate on VoIP, cloud PBX, and omnichannel platforms like Genesys and Five9 to ensure seamless client interaction.",
  },
  {
    icon: <Smartphone className="w-[20px] h-[20px] text-black-300" />,
    title: "Compliance & Security",
    description:
      "We follow GDPR, HIPAA, and ISO standards with robust data encryption, access control, and auditing for data protection.",
  },
];

// BPO/KPO features
const features = [
  {
    number: "01",
    title: "Process Optimization",
    description:
      "We streamline business processes through automation and workflow restructuring to increase operational efficiency.",
  },
  {
    number: "02",
    title: "Scalable Teams",
    description:
      "Our flexible workforce model allows rapid scaling based on your business needs, reducing cost and ramp-up time.",
  },
  {
    number: "03",
    title: "Domain Expertise",
    description:
      "Skilled professionals with sector-specific experience handle tasks with precision and compliance at scale.",
  },
  {
    number: "04",
    title: "24/7 Global Delivery",
    description:
      "Round-the-clock services from multiple geographies ensure coverage across time zones and reduced downtime.",
  },
  {
    number: "05",
    title: "Quality & Compliance",
    description:
      "We maintain high standards with SLA monitoring, QA audits, and adherence to industry and data regulations.",
  },
];

export default function BpoandKpoSection() {
  return (
    <>
      {/* Hero Section */}
      <section className="text-black mt-10 py-15 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-2xl w-full">
          <h2 className="text-4xl md:text-6xl font-bold leading-tight text-gray-900">
            <span>BPO / KPO</span>
            <br />
            <span>Services</span>
          </h2>
          <p className="mt-6 text-gray-700 text-md">
            We deliver scalable BPO and KPO services that drive efficiency, reduce costs, and enhance business outcomes. From customer support to complex research, we have you covered.
          </p>
          <div className="flex flex-wrap gap-4 mt-8 ">
            {[
              "BPO SERVICES",
              "KPO SOLUTIONS",
              "PROCESS AUTOMATION",
              "QUALITY ASSURANCE",
              "TECH SUPPORT",
              "DATA SECURITY",
              "WHY OUTSOURCE",
              "CLIENT SUCCESS",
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
            src="/ui&ux.svg"
            alt="BPO/KPO Illustration"
            width={500}
            height={500}
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 md:px-20 bg-gray-50 text-center">
        <h3 className="text-4xl font-semibold text-gray-900 mb-10">
          Our BPO/KPO Service Impact
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-gray-800">
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-6xl font-bold text-gray-900">500+</p>
            <p className="mt-2 text-sm">Processes Optimized</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-6xl font-bold text-gray-900">4.9★</p>
            <p className="mt-2 text-sm">Client Satisfaction Score</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-6xl font-bold text-gray-900">99%</p>
            <p className="mt-2 text-sm">SLAs Met Consistently</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-12 md:px-14 bg-white">
        <span className="text-xs   mb-4  uppercase tracking-wider bg-gray-200 px-2 py-1 rounded lg:ml-48">
          BPO/KPO Features
        </span>
        <h2 className="text-4xl font-semibold text-black my-3 lg:ml-48">
          Elevating Operations through Expertise
        </h2>
        <p className="text-md text-gray-600 mb-10 max-w-3xl lg:ml-48">
          From front-office to back-end services, we deliver excellence through a people-process-tech approach tailored to your business.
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
                  <span className="text-xl w-[20px] h-[20px] border border-gray-300 bg-gray-100 rounded-full px-3.5 py-2">
                    {index + 1}
                  </span>
                  <h3 className="text-sm mt-4  text-black">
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
              Industries We Serve with BPO/KPO
            </h2>
            <p className="text-gray-600 max-w-3xl">
              As a trusted outsourcing partner, we deliver business value across verticals through smart operations and expert services.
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
          <span className="text-xs  uppercase tracking-wider bg-gray-200 px-2 py-1 rounded">
            Tech Stack
          </span>
          <h2 className="text-4xl font-semibold text-gray-900 mt-3">
            Our BPO/KPO Tech Stack
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl text-base">
            Leveraging the right technologies to enable automation, insight, and compliance in outsourced business operations.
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
                <h3 className="  text-sm text-gray-800 mb-2">{item.title}</h3>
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
              <h2 className="text-xl md:text-2xl font-semibold leading-snug mb-2">
                Ready to streamline your operations with expert outsourcing?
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
                Start Outsourcing Now
              </button>
            </div>
          </div>

          <div className="md:w-[42%] w-full h-full">
            <img
              src="/ui&uxdown.svg"
              alt="BPO/KPO Promo"
              className="w-full h-full object-cover md:rounded-r-xl"
            />
          </div>
        </div>
      </div>
    </>
  );
}