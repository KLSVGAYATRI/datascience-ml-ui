"use client";

import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Brain,
  Image as ImageIcon,
  Mic,
  Palette,
  Bot,
  Factory,
  Heart,
  DollarSign,
  ShoppingCart,
  Car,
  Users,
  Home,
  Cpu,
  Book,
  BarChart3,
  Database,
  ServerCog,
  LineChart,
  Workflow,
  Cloud,
  Settings,
  Satellite,
} from "lucide-react";
import { IconGoogleMaps } from "../Icons/IconGoogleMaps";
import { FaStar } from "react-icons/fa";
import { companies } from "../models/navbarLinks";

const features = [
  {
    title: "Expert Business Intelligence Team",
    description:
      "Our team of BI specialists brings deep expertise in data analytics and visualization, delivering tailored solutions that transform raw data into actionable insights for smarter business decisions.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=60",
  },
  {
    title: "Collaborative BI Development",
    description:
      "As a leading business intelligence company, we prioritize transparent collaboration. We work closely with your team, providing frequent updates, incorporating feedback, and ensuring BI solutions align perfectly with your strategic goals.",
    image:
      "https://images.unsplash.com/photo-1551836022-4c4c79ecde17?auto=format&fit=crop&w=600&q=60",
  },
  {
    title: "Cutting-Edge BI Solutions",
    description:
      "We design innovative business intelligence solutions that automate reporting, enhance decision-making, and unlock new growth opportunities across industries.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=60",
  },
  {
    title: "Ongoing BI Optimization",
    description:
      "Our team ensures your BI systems stay ahead with continuous updates, dashboard enhancements, and proactive maintenance to deliver optimal performance and reliability.",
    image:
      "https://images.unsplash.com/photo-1532619675605-64742c781abf?auto=format&fit=crop&w=600&q=60",
  },
];

const industries = [
  { title: "Manufacturing", icon: Factory },
  { title: "Healthcare", icon: Heart },
  { title: "Finance", icon: DollarSign },
  { title: "Retail & eCommerce", icon: ShoppingCart },
  { title: "Automotive", icon: Car },
  { title: "Social Networking", icon: Users },
  { title: "Real Estate", icon: Home },
  { title: "Technology", icon: Cpu },
  { title: "Education", icon: Book },
  { title: "Telecommunications", icon: Satellite },
];

// ---------- Stats Section Data ----------
const stats = [
  { value: 2, label: "Years into Delivering Innovative BI Solutions" },
  { value: 10, label: "BI Experts under One Roof" },
  { value: 20, label: "Successfully Delivered BI Projects" },
  { value: 98, label: "Client Success & Retention Rate", suffix: "%" },
];

// ---------- Services Section Data ----------
const services = [
  {
    id: 1,
    title: "BI Dashboard Development",
    description:
      "We design and build powerful BI dashboards using tools like Power BI, Tableau, and Looker, tailored to your business needs for real-time insights and performance monitoring.",
    icon: BarChart3, // dashboard & insights
  },
  {
    id: 2,
    title: "Data Warehousing & ETL",
    description:
      "Our team helps design and optimize data warehouses, implementing ETL pipelines to ensure your business data is accurate, structured, and analytics-ready.",
    icon: Database, // data storage
  },
  {
    id: 3,
    title: "BI Integration and Deployment",
    description:
      "We integrate BI platforms seamlessly into your workflows, products, or systems, ensuring scalability, security, and real-time decision-making capabilities.",
    icon: ServerCog, // system integration
  },
  {
    id: 4,
    title: "Advanced Analytics Engineering",
    description:
      "Our experts engineer end-to-end BI and analytics solutions, from data modeling to predictive analytics, delivering reliable systems that meet enterprise-grade standards.",
    icon: LineChart, // analytics & trends
  },
  {
    id: 5,
    title: "BI-Powered Automation",
    description:
      "We enable businesses to leverage BI for automated reporting, KPI tracking, forecasting, and personalized insights for stakeholders across departments.",
    icon: Workflow, // automation process
  },
  {
    id: 6,
    title: "Business Intelligence as a Service (BIaaS)",
    description:
      "Through partnerships with cloud providers like AWS, Azure, and GCP, we deliver scalable and secure BI solutions as a service, giving you access to advanced analytics without infrastructure complexity.",
    icon: Cloud, // cloud BI services
  },
  {
    id: 7,
    title: "BI Model Operations (BIOps)",
    description:
      "We implement BIOps practices to monitor, maintain, and continuously improve your BI systems, ensuring data accuracy, compliance, and long-term efficiency.",
    icon: Settings, // operations & monitoring
  },
];

// ---------- BI Tools Section Data ----------
const aiModels = [
  {
    id: 1,
    icon: <Brain className="text-blue-500 h-[20px] w-[20px] strokeWidth={2}" />,
    title: "Power BI",
    description:
      "We help businesses leverage Microsoft Power BI to create interactive dashboards, unify data from multiple sources, and empower data-driven decision-making across all levels of the organization.",
  },
  {
    id: 2,
    icon: (
      <ImageIcon className="text-blue-500 h-[20px] w-[20px] strokeWidth={2}" />
    ),
    title: "Tableau",
    description:
      "With our specialized knowledge in Tableau, we assist businesses in creating compelling visualizations, dashboards, and reports that drive actionable insights and enhance strategic planning.",
  },
  {
    id: 3,
    icon: <Mic className="text-blue-500 h-[20px] w-[20px] strokeWidth={2}" />,
    title: "Looker",
    description:
      "Our BI consultants enable organizations to leverage Looker for data exploration, real-time analytics, and self-service reporting, ensuring transparency and collaboration across teams.",
  },
  {
    id: 4,
    icon: (
      <Palette className="text-blue-500 h-[20px] w-[20px] strokeWidth={2}" />
    ),
    title: "Qlik",
    description:
      "With Qlik’s powerful BI capabilities, we empower businesses to gain deeper insights through associative data models, uncovering patterns and driving smarter business outcomes.",
  },
  {
    id: 5,
    icon: <Bot className="text-blue-500 h-[20px] w-[20px] strokeWidth={2}" />,
    title: "Sisense",
    description:
      "By integrating Sisense, organizations can simplify complex data, accelerate analysis, and deliver embedded analytics, ensuring stakeholders have access to real-time insights at their fingertips.",
  },
];

export default function BIPage() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const [active, setActive] = useState(services[0]);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);
  const [active2, setActive2] = useState(features[1]);

  // ---------- Intersection Observer for Stats ----------
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setInView(true);
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  // ---------- Animate Counting ----------
  useEffect(() => {
    if (!inView) return;

    stats.forEach((stat, index) => {
      let start = 0;
      const end = stat.value;
      const duration = 1500;
      const stepTime = 1000 / 60;
      const increment = end / (duration / stepTime);

      const counter = () => {
        start += increment;
        if (start < end) {
          setCounts((prev) => {
            const newCounts = [...prev];
            newCounts[index] = Math.floor(start);
            return newCounts;
          });
          requestAnimationFrame(counter);
        } else {
          setCounts((prev) => {
            const newCounts = [...prev];
            newCounts[index] = end;
            return newCounts;
          });
        }
      };

      requestAnimationFrame(counter);
    });
  }, [inView]);
  // ---------- Sync Scroll Left & Right ----------
  useEffect(() => {
    const left = leftRef.current;
    const right = rightRef.current;

    if (!left || !right) return;

    const handleScrollLeft = () => {
      right.scrollTop = left.scrollTop;
    };
    const handleScrollRight = () => {
      left.scrollTop = right.scrollTop;
    };

    left.addEventListener("scroll", handleScrollLeft);
    right.addEventListener("scroll", handleScrollRight);

    return () => {
      left.removeEventListener("scroll", handleScrollLeft);
      right.removeEventListener("scroll", handleScrollRight);
    };
  }, []);

  return (
    <div className="text-gray-900 bg-white">
      <section
        className="flex flex-col items-center justify-center w-full px-6 py-32 text-center md:py-44"
        ref={sectionRef}
      >
        <h1 className="text-xl font-bold leading-tight text-black md:text-6xl">
          Data-Driven{" "}
          <span className="text-[#82CB15]">
            {" "}
            Business <br />
            Intelligence{" "}
          </span>{" "}
          Solutions
        </h1>
        <p className="max-w-3xl mt-6 text-gray-700 text-md md:text-md">
          Leverage cutting-edge business intelligence to automate reporting,
          enhance decision-making, and accelerate digital transformation for
          your business growth.
        </p>
        <br />
        <Button
          size="lg"
          variant="outline"
          className="group rounded-full p-[20px]"
        >
          <span className="px-2 py-1">Explore Talk to Our Experts</span>
        </Button>
      </section>

      {/* ---------- clients Section ---------- */}
      <section id="companies" className="relative z-10 pt-1 pb-24 bg-white">
        <div className="container mx-auto">
          <div className="flex flex-col items-center text-sm font-semibold text-center">
            {/* Top Text */}
            <p className="text-sm font-semibold text-black uppercase">
              Explore Our Trusted Partners
            </p>

            {/* Ratings Row */}
            <div className="flex justify-center mt-2">
              <div className="flex items-center space-x-2">
                {/* Icon */}
                <IconGoogleMaps />
                {/* Stars + Rating */}
                <div className="flex space-x-1 text-black">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-xs" />
                  ))}
                </div>
                <div className="flex items-center space-x-1 text-xs">
                  <span className="">4.9</span>
                  <span>Rating</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-6 shadow-sm w-[80%] items-center flex justify-center mx-auto py-10 rounded-lg">
            <div className="grid grid-cols-2 gap-2 place-items-center md:grid-cols-4 xl:grid-cols-8 xl:gap-4">
              {companies.map((logo, idx) => (
                <img
                  width="120"
                  height="150"
                  key={idx}
                  src={logo.logo}
                  alt={logo.logo}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Services Section ---------- */}
      <div className="px-4 py-10 text-gray-900 bg-white md:px-20">
        <h1 className="text-xl font-bold leading-tight md:text-4xl md:w-[60%]">
          Our Custom Range of
          <span className="text-[#82CB15]">
            {" "}
            {""}Business Intelligence Consulting{" "}
          </span>{" "}
          Services
        </h1>
        <p className="max-w-4xl mt-4 text-gray-600">
          As one of the globally recognized business intelligence consulting
          companies, we specialize in offering tailored BI solutions designed to
          drive innovation and take your business to greater heights.
        </p>

        {/* Desktop view */}
        <div className="hidden mt-10 overflow-hidden border shadow-sm md:grid md:grid-cols-2 rounded-xl">
          {/* Left list */}
          <div className="custom-scroll w-full bg-gradient-to-b from-gray-100 to-gray-200 text-md text-black max-h-[450px] overflow-y-auto md:p-8">
            <ul className="divide-y divide-white/30">
              {services.map((service) => (
                <li
                  key={service.id}
                  className={`px-6 py-6 cursor-pointer transition ${
                    active.id === service.id
                      ? "   font-semibold bg-white/10"
                      : "hover:bg-white"
                  }`}
                  onClick={() => setActive(service)}
                >
                  <span className="mr-2">{`0${service.id}.`}</span>
                  {service.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Right content */}
          <div className="flex flex-col justify-center p-8 bg-white md:p-12">
            <div className="flex flex-col items-start gap-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <active.icon
                  className="text-gray-500"
                  size={20}
                  strokeWidth={2}
                />
              </div>
              <h3 className="text-xl font-bold md:text-2xl">{active.title}</h3>
            </div>
            <p className="mt-4 text-gray-700">{active.description}</p>
          </div>
        </div>

        {/* Mobile accordion */}
        <div className="mt-8 md:hidden">
          {services.map((service) => (
            <div
              key={service.id}
              className="mb-4 overflow-hidden border rounded-lg"
            >
              <button
                onClick={() => setActive(service)}
                className={`w-full text-left px-4 py-4 bg-gradient-to-r from-gray-100 to-gray-200  font-medium ${
                  active.id === service.id ? "bg-white" : ""
                }`}
              >
                {`0${service.id}.`} {service.title}
              </button>

              {/* Slide down content */}
              {active.id === service.id && (
                <div className="p-4 animate-slideDown">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <active.icon className="text-gray-500" size={20} />
                    </div>
                    <h3 className="text-lg font-bold">{service.title}</h3>
                  </div>
                  <p className="mt-3 ">{service.description}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Stats Section ---------- */}
      <div className="flex flex-col items-center w-full px-6 py-16">
        <div className="grid w-full max-w-6xl grid-cols-1 gap-10 text-center md:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index}>
              <h2 className="text-6xl font-bold text-black">
                {counts[index]}
                {stat.suffix || "+"}
              </h2>
              <p className="mt-2 text-sm text-gray-700">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- BI Tools Section ---------- */}
      <section className="px-6 py-20 bg-transparent md:px-20">
        <div className="grid items-start gap-12 mx-auto md:grid-cols-2 max-w-7xl">
          {/* Left (Sticky) */}
          <div className="flex flex-col gap-y-4 md:sticky md:top-[6.25rem] pr-4">
            <h2 className="text-xl font-bold text-black md:text-4xl">
              <span className="text-[#82CB15]">BI Tools </span>We Utilize for
              Your Business
            </h2>
            <p className="max-w-lg mt-6 text-gray-700">
              We harness the capabilities of top BI platforms to build efficient
              and robust data-driven solutions that unlock insights and
              automation.
            </p>
          </div>

          {/* Right (Scrollable) */}
          <div className="flex flex-col gap-10 pr-4 ">
            {aiModels.map((model) => (
              <div
                key={model.id}
                className="flex flex-col gap-4 pb-6 border-b border-gray-300"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-100 rounded-lg">{model.icon}</div>
                  <h3 className="text-xl font-semibold text-black">
                    {model.title}
                  </h3>
                </div>
                <p className="text-sm text-gray-600">{model.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <br />

      <div className="w-full py-16 mb-8 bg-gray-100">
        <div className="px-4 mx-auto max-w-7xl">
          {/* Heading */}
          <h2 className="text-xl font-bold leading-tight md:text-4xl">
            Industries We Transform with Our <br />
            Custom{" "}
            <span className="text-[#82CB15]">
              Business Intelligence Solutions{" "}
            </span>
          </h2>
          {/* Subheading */}
          <p className="max-w-3xl mt-6">
            No matter your business domain or industry, we develop tailored BI
            solutions that enhance your offerings, automate reporting, and
            unlock new growth opportunities through intelligent dashboards,
            analytics, and data insights.
          </p>

          {/* Grid */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-[2px] bg-gray-200 rounded-lg overflow-hidden">
            {industries.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-center gap-3 p-6 transition-colors bg-gray-100 hover:bg-gray-300"
                >
                  <div className="flex items-center justify-center p-3 rounded-lg">
                    <Icon className="size={20} h-[20px] w-[20px] strokeWidth={2}" />
                  </div>
                  <p className="text-sm md:text-base">{item.title}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <section className="py-16">
        <div className="px-4 mx-auto max-w-7xl">
          {/* Heading */}
          <h2 className="text-xl font-bold leading-tight md:text-4xl md:w-[60%]">
            Know Why Leaders Make Us Their Go-To &nbsp;
            <span className="text-[#82CB15]">
              Business Intelligence Development Company
            </span>
          </h2>
          <p className="max-w-3xl mt-6">
            With our custom BI development services, we enable businesses to
            embark on a transformative journey while paving the way to
            unparalleled growth and innovation.
          </p>

          {/* Content */}
          <div className="grid gap-8 mt-12 md:grid-cols-3">
            {/* Left side - feature list */}
            <div className="flex flex-col space-y-6">
              {features.map((feature) => (
                <button
                  key={feature.title}
                  onClick={() => setActive2(feature)}
                  className={`text-left text-lg font-semibold transition ${
                    active2.title === feature.title
                      ? "text-black"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {active2.title === feature.title && (
                    <span className="inline-block mr-2 text-white">•</span>
                  )}
                  {feature.title}
                </button>
              ))}
            </div>

            {/* Center - image changes dynamically */}
            <div className="flex items-start justify-center">
              <img
                src={active2.image}
                alt={active2.title}
                className="object-cover w-full h-auto rounded-xl"
              />
            </div>

            {/* Right side - description */}
            <div className="flex items-start">
              <p>{active2.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col items-center justify-center px-6 py-20 text-center bg-white">
        {/* Main Heading */}
        <h2 className="max-w-3xl text-xl font-semibold leading-snug sm:text-3xl md:text-4xl md:w-[60%]">
          <span className="font-bold ">98% of global executives</span> trust{" "}
          <span className="font-bold text-[#82CB15]">
            Business Intelligence platforms
          </span>{" "}
          to design their business strategies for the next{" "}
          <span className="font-bold text-[#82CB15]">3–5 years</span>
        </h2>

        {/* Subheading */}
        <p className="mt-4 text-sm text-gray-600 sm:text-lg">
          Unlock the transformative power of Business Intelligence services with
          Lomma
        </p>

        {/* Button */}
        <button className="flex items-center gap-2 px-6 py-3 mt-8 transition border border-gray-500 rounded-lg hover:bg-gray-100">
          Connect with a BI Expert
          <span className="ml-1">→</span>
        </button>
      </section>
    </div>
  );
}
