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

// QA & Testing stats
const featuresList = [
  "99% defect detection rate",
  "2X faster testing cycles",
  "85% improved app stability",
  "60% reduction in post-launch bugs",
  "4X increase in test coverage",
];

// Industries served with QA & Testing
const industries = [
  {
    icon: <FiCheckCircle className="size={20} strokeWidth={2}" />,
    title: "Mobile Apps",
    description:
      "Thorough testing across diverse devices and OS versions to guarantee performance, responsiveness, and bug-free experiences for iOS and Android users.",
  },
  {
    icon: <FiMonitor className="size={20} strokeWidth={2}" />,
    title: "Web Platforms",
    description:
      "Cross-browser and cross-device testing for responsive web apps to ensure consistent behavior and user interface integrity everywhere.",
  },
  {
    icon: <FiShield className="size={20} strokeWidth={2}" />,
    title: "SaaS Products",
    description:
      "Functional, regression, and security testing for SaaS apps to ensure reliable, secure, and scalable user experiences across global deployments.",
  },
  {
    icon: <FiBarChart className="size={20} strokeWidth={2}" />,
    title: "E-Commerce",
    description:
      "Testing for secure payment processing, seamless checkout flows, and robust performance under peak traffic conditions.",
  },
  {
    icon: <FiClipboard className="size={20} strokeWidth={2}" />,
    title: "Enterprise Software",
    description:
      "Validation of mission-critical business logic, role-based access controls, and integration with third-party systems.",
  },
  {
    icon: <FiSearch className="size={20} strokeWidth={2}" />,
    title: "AR/VR Applications",
    description:
      "Performance testing for immersive interactions, latency checks, and ensuring consistent 3D rendering across devices.",
  },
  {
    icon: <FiCode className="size={20} strokeWidth={2}" />,
    title: "Gaming Applications",
    description:
      "Frame rate optimization, input response testing, and real-device compatibility checks to deliver glitch-free gameplay.",
  },
  {
    icon: <FiCheckCircle className="size={20} strokeWidth={2}" />,
    title: "Wearable Tech",
    description:
      "Battery testing, Bluetooth sync, gesture control checks, and usability validation for smartwatches and fitness trackers.",
  },
];

const techStack = [
  {
    icon: <CheckCircle className="h-[20px] w-[20px] text-black-300" />,
    title: "Automated Testing",
    description:
      "Leverage Selenium, Cypress, and Appium to automate regression, smoke, and end-to-end test cases across browsers and devices, improving test accuracy and reducing manual effort.",
  },
  {
    icon: <Bug className="h-[20px] w-[20px] text-black-300" />,
    title: "Bug Tracking",
    description:
      "Utilize Jira and Bugzilla for centralized bug tracking, sprint-based issue prioritization, and seamless collaboration between QA and development teams.",
  },
  {
    icon: <Search className="h-[20px] w-[20px] text-black-300" />,
    title: "Performance Testing",
    description:
      "Use JMeter, LoadRunner, and BlazeMeter to conduct load, stress, and spike testing — ensuring applications scale under varying user loads and peak usage conditions.",
  },
  {
    icon: <ShieldCheck className="h-[20px] w-[20px] text-black-300" />,
    title: "Security Testing",
    description:
      "Run automated and manual penetration testing with OWASP ZAP, Burp Suite, and SonarQube to uncover vulnerabilities, prevent data leaks, and ensure robust security compliance.",
  },
  {
    icon: <BarChart className="h-[20px] w-[20px] text-black-300" />,
    title: "Analytics & Reporting",
    description:
      "Integrate TestRail, Zephyr, and Allure Reports to track test case coverage, analyze defect trends, and generate insightful QA dashboards for stakeholders.",
  },
];

const features = [
  {
    number: "01",
    title: "Comprehensive Test Coverage",
    description:
      "From UI to backend, APIs to third-party integrations — our test plans ensure complete functional, regression, and edge case validation using test matrices and risk-based testing models.",
  },
  {
    number: "02",
    title: "Automated & Manual Testing",
    description:
      "Balance speed and precision with Selenium, Cypress, and Appium for automated checks, combined with exploratory manual testing to uncover UX anomalies and critical edge-case issues.",
  },
  {
    number: "03",
    title: "Security & Compliance",
    description:
      "We implement static and dynamic security testing (SAST & DAST) to identify vulnerabilities and ensure compliance with global standards such as GDPR, HIPAA, PCI-DSS, and ISO 27001.",
  },
  {
    number: "04",
    title: "Performance Optimization",
    description:
      "We simulate real-world traffic using JMeter and LoadRunner to detect memory leaks, slow APIs, and scalability issues — optimizing server response time and system stability.",
  },
  {
    number: "05",
    title: "Continuous Testing",
    description:
      "Integrated into your CI/CD workflows with Jenkins, GitHub Actions, and GitLab CI, enabling real-time regression checks, faster feedback loops, and accelerated deployment cycles.",
  },
];

export default function QATestingSection() {
  return (
    <>
      {/* Hero Section */}
      <section className="text-black mt-20 py-20 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-2xl w-full">
          <h2 className="text-4xl md:text-6xl font-bold leading-tight text-gray-900">
            <span>QA &</span>
            <br />
            <span>Testing</span>
          </h2>
          <p className="mt-6 text-gray-700 text-md">
            We deliver robust QA and testing services to ensure your product is reliable, secure, and user-ready. From automated testing to performance validation, we catch issues before your users do.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            {[
              "QA SERVICES",
              "TESTING PROCESS",
              "AUTOMATION",
              "PERFORMANCE TESTING",
              "SECURITY TESTING",
              "TEST REPORTING",
              "WHY CHOOSE US",
              "CASE STUDIES",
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
            src="/testinghome.svg" // Replace with your QA/Testing illustration
            alt="QA & Testing Illustration"
            width={500}
            height={500}
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 md:px-20 bg-gray-50 text-center">
        <h3 className="text-4xl font-semibold text-gray-900 mb-10">
          Our QA & Testing Impact
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-gray-800">
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-6xl font-bold text-gray-900">150+</p>
            <p className="mt-2 text-sm">Testing Projects Delivered</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-6xl font-bold text-gray-900">4.9★</p>
            <p className="mt-2 text-sm">Average Client Rating</p>
          </div>
          <div className="border-gray-300 rounded-lg p-6">
            <p className="text-6xl font-bold text-gray-900">92%</p>
            <p className="mt-2 text-sm">Client Retention Rate</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-12 md:px-14 bg-white">
        <span className="text-xs uppercase tracking-wider bg-gray-200 px-2 py-1 rounded lg:ml-48">
          Testing Features
        </span>
        <h2 className="text-4xl font-semibold text-black my-3 lg:ml-48">
          Ensuring Quality That Builds Trust
        </h2>
        <p className="text-md text-gray-600 mb-10 max-w-3xl lg:ml-48">
          From functional testing to performance optimization, we deliver rigorous QA processes that ensure your product is flawless and ready for launch.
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
                  <span className="text-md border h-[20px] w-[20px] border-gray-300 bg-gray-100 rounded-froml px-3.5 py-2">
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
              Industries We Serve with QA & Testing
            </h2>
            <p className="text-gray-600 max-w-3xl text-md">
              As a leading QA and testing provider, we ensure quality across industries, delivering robust and reliable digital products.
            </p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {industries.map((item, index) => (
              <div key={index} className="break-inside-avoid bg-gray-100 p-6 rounded-[5px]">
                <div className="mb-4 text-xl">{item.icon}</div>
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
            Tech Stack
          </span>
          <h2 className="text-4xl font-semibold text-gray-900 mt-3">
            Our QA & Testing Tech Stack
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl text-base text-md">
            We leverage industry-leading tools to deliver comprehensive, efficient, and reliable testing solutions.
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
                <div className="mb-4 text-sm">{item.icon}</div>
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
              <h2 className="text-xl md:text-2xl font-semibold leading-snug mb-2">
                Ready to ensure your product is flawless and user-ready?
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
                Start Testing Now
              </button>
            </div>
          </div>

          <div className="md:w-[42%] w-full h-full">
            <img
              src="/testingcards.svg"
              alt="QA & Testing Promo"
              className="w-full h-full object-cover md:rounded-r-xl"
            />
          </div>
        </div>
      </div>
    </>
  );
}