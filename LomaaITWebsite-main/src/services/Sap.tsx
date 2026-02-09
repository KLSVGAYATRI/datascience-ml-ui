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

// SAP Solutions stats
const featuresList = [
  "99% process automation accuracy",
  "2X faster ERP deployment",
  "85% increase in operational efficiency",
  "60% reduction in manual errors",
  "4X improvement in data visibility",
];

// Industries served with SAP Solutions
const industries = [
  {
    icon: <FiCheckCircle className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "Manufacturing",
    description:
      "Optimize production planning, material management, and real-time analytics to drive smarter operations and cost savings.",
  },
  {
    icon: <FiMonitor className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "Retail & E-Commerce",
    description:
      "Streamline inventory, supply chain, and customer experience with real-time data-driven insights using SAP S/4HANA.",
  },
  {
    icon: <FiShield className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "Healthcare",
    description:
      "Leverage SAP for patient data management, compliance, and seamless operations across hospitals and labs.",
  },
  {
    icon: <FiBarChart className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "Finance",
    description:
      "Improve financial reporting, planning, and compliance with SAP's powerful analytics and real-time dashboards.",
  },
  {
    icon: <FiClipboard className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "Logistics & Supply Chain",
    description:
      "Gain end-to-end visibility, optimize routing, and ensure timely delivery using SAP’s advanced SCM capabilities.",
  },
  {
    icon: <FiSearch className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "Utilities",
    description:
      "Use SAP to streamline billing, asset management, outage handling, customer engagement, and regulatory compliance in the utilities sector ",
  },
  {
    icon: <FiCode className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "Technology & IT",
    description:
      "Integrate core business processes and streamline project management with agile SAP modules tailored to tech firms.",
  },
  {
    icon: <FiCheckCircle className="size={20} strokeWidth={2} w-[20px] h-[20px] " />,
    title: "Automotive",
    description:
      "Enable lean manufacturing, supplier collaboration, and parts traceability with SAP for automotive enterprises.",
  },
];

const techStack = [
  {
    icon: <CheckCircle className="w-[20px] h-[20px] text-black-300" />,
    title: "SAP S/4HANA",
    description:
      "Unlock real-time analytics, faster transactions, and seamless business integration with SAP’s next-gen ERP suite.",
  },
  {
    icon: <Bug className="w-[20px] h-[20px] text-black-300" />,
    title: "SAP Fiori",
    description:
      "Deliver an intuitive and role-based user experience across devices, simplifying daily operations and boosting productivity.",
  },
  {
    icon: <Search className="w-[20px] h-[20px] text-black-300" />,
    title: "SAP Analytics Cloud",
    description:
      "Make data-driven decisions with integrated planning, business intelligence, and predictive analytics in one platform.",
  },
  {
    icon: <ShieldCheck className="w-[20px] h-[20px] text-black-300" />,
    title: "SAP BTP",
    description:
      "Extend and customize SAP applications on the Business Technology Platform with integrated services and tools.",
  },
  {
    icon: <BarChart className="w-[20px] h-[20px] text-black-300" />,
    title: "SAP Integration Suite",
    description:
      "Connect on-premise and cloud systems seamlessly to achieve end-to-end process orchestration across your landscape.",
  },
];

const features = [
  {
    number: "01",
    title: "End-to-End ERP Solutions",
    description:
      "Implement SAP modules spanning finance, supply chain, procurement, and HR to unify enterprise-wide operations.",
  },
  {
    number: "02",
    title: "Custom SAP Development",
    description:
      "Tailor SAP systems with custom Fiori apps, ABAP enhancements, and third-party integrations for unique business needs.",
  },
  {
    number: "03",
    title: "Security & Compliance",
    description:
      "Ensure GDPR, SOX, and ISO compliance with SAP's built-in GRC and access control tools for secure operations.",
  },
  {
    number: "04",
    title: "Data-Driven Decision Making",
    description:
      "Leverage embedded analytics and predictive tools to gain insights and drive strategic decisions across departments.",
  },
  {
    number: "05",
    title: "Cloud & On-Premise Flexibility",
    description:
      "Deploy SAP solutions in hybrid, cloud, or on-prem environments to match your infrastructure and scalability goals.",
  },
];

export default function SAPSolutionsSection() {
  return (
    <>
      {/* Hero Section */}
      <section className="text-black mt-10 py-15 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-2xl w-full">
          <h2 className="text-6xl md:text-6xl font-bold leading-tight text-gray-900">
            <span>SAP</span>
            <br />
            <span>Solutions</span>
          </h2>
          <p className="mt-6 text-gray-700 text-md">
            Transform your enterprise with robust SAP solutions tailored to streamline operations, improve visibility, and drive innovation across every function.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            {[
              "SAP SERVICES",
              "S/4HANA MIGRATION",
              "FLEXIBLE DEPLOYMENT",
              "SAP INTEGRATION",
              "SAP SECURITY",
              "SAP ANALYTICS",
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
            src="/digital.svg"
            alt="SAP Solutions Illustration"
            width={500}
            height={500}
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 md:px-20 bg-gray-50 text-center">
        <h3 className="text-4xl font-semibold text-gray-900 mb-10">
          Our SAP Solutions Impact
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-gray-800">
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-6xl font-bold text-gray-900">120+</p>
            <p className="mt-2 text-sm">SAP Projects Delivered</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-6xl font-bold text-gray-900">4.8★</p>
            <p className="mt-2 text-sm">Client Satisfaction Score</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-6xl font-bold text-gray-900">90%</p>
            <p className="mt-2 text-sm">Faster Time-to-Value</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-12 md:px-14 bg-white">
        <span className="text-xs   uppercase tracking-wider bg-gray-200 px-2 py-1 rounded lg:ml-48">
          SAP Features
        </span>
        <h2 className="text-4xl font-semibold text-gray-900 my-3 lg:ml-48">
          Empowering Enterprises with SAP
        </h2>
        <p className="text-md text-gray-600 mb-10 max-w-3xl lg:ml-48">
          Our SAP implementation and customization capabilities drive operational excellence, enabling smarter decisions and better business outcomes.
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
                  <span className="text-xl font-bold border border-gray-300 bg-gray-100 rounded-froml px-3.5 py-2">
                    {index + 1}
                  </span>
                  <h3 className="text-sm mt-4   text-black">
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
              Industries We Serve with SAP
            </h2>
            <p className="text-gray-600 max-w-3xl">
              We bring SAP innovation to every industry, aligning digital transformation with your business goals.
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
            Our SAP Technology Stack
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl text-base">
            We harness the best SAP tools and platforms to deliver integrated, scalable, and intelligent enterprise solutions.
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
              <h2 className="text-xl md:text-2xl font-bold leading-snug mb-2">
                Ready to unlock enterprise transformation with SAP?
              </h2>
              <p className="text-sm font-semibold mb-2">Here’s what you can expect:</p>
              <p className="text-xs text-gray-500 font-semibold mb-2">Results that drive impact:</p>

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
                Get Started with SAP
              </button>
            </div>
          </div>

          <div className="md:w-[42%] w-full h-full">
            <img
              src="/ui&uxdown.svg"
              alt="SAP Solutions Promo"
              className="w-full h-full object-cover md:rounded-r-xl"
            />
          </div>
        </div>
      </div>
    </>
  );
}