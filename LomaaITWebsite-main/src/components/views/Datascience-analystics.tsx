"use client";

import React, { useEffect, useRef, useState } from "react";
import Component from "@/components/ui/stacking-card";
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
  Compass,
  GitBranch,
  TrendingUp,
  BarChart3,
  Presentation,
  Cloud,
  Satellite,
} from "lucide-react";
import { IconGoogleMaps } from "../Icons/IconGoogleMaps";
import { FaStar } from "react-icons/fa";
import { companies } from "../models/navbarLinks";
import { AnimatedButton } from "../Button/AnimatedButton";
import { bookCall } from "@/lib/utils";

const features = [
  {
    icon: "Globe",
    title: "Expert Data Science Team",
    description:
      "Our team of data scientists and analysts bring expertise in statistical modeling, advanced analytics, and business intelligence, delivering actionable insights that support data-driven decisions.",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=60",
  },
  {
    icon: "Rocket",
    title: "Collaborative Analytics Approach",
    description:
      "As a leading data science consulting company, we prioritize transparent collaboration. We align analytics initiatives with your objectives through regular updates, workshops, and iterative feedback.",
    image:
      "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=600&q=60",
  },
  {
    icon: "Globe",
    title: "Cutting-Edge Data Solutions",
    description:
      "We design modern data pipelines, dashboards, and AI-powered tools to help businesses optimize operations, enhance customer experiences, and unlock new opportunities.",
    image:
      "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=600&q=60",
  },
  {
    icon: "LifeBuoy",
    title: "Continuous Data Optimization",
    description:
      "Our experts ensure your analytics systems evolve with your business, offering regular enhancements, performance monitoring, and tailored reporting for sustained success.",
    image:
      "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=600&q=60",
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

const stats = [
  { value: 2, label: "Years Delivering Data Science Solutions" },
  { value: 10, label: "Data Experts Under One Roof" },
  { value: 20, label: "Analytics Projects Successfully Delivered" },
  { value: 98, label: "Client Success & Retention Rate", suffix: "%" },
];

const services = [
  {
    id: 1,
    title: "Data Strategy & Consulting",
    description:
      "We help you define and execute a clear data strategy, aligning business goals with analytics solutions to maximize value from your data assets.",
    icon: Compass, // strategy, guidance
  },
  {
    id: 2,
    title: "Data Engineering & Pipelines",
    description:
      "Our team builds scalable data pipelines, ETL processes, and integration frameworks that prepare and structure data for reliable analysis.",
    icon: GitBranch, // pipelines & data flow
  },
  {
    id: 3,
    title: "Predictive & Prescriptive Analytics",
    description:
      "We apply statistical and advanced analytics techniques to forecast trends, identify risks, and recommend data-driven actions for your business.",
    icon: TrendingUp, // forecasting & prediction
  },
  {
    id: 4,
    title: "Business Intelligence (BI) Solutions",
    description:
      "From dashboards to reporting systems, we deliver BI solutions that turn complex datasets into clear insights for decision-makers.",
    icon: BarChart3, // BI dashboards & reports
  },
  {
    id: 5,
    title: "Data Visualization & Storytelling",
    description:
      "We create engaging dashboards and reports that communicate insights effectively, making data understandable for all stakeholders.",
    icon: Presentation, // storytelling & visuals
  },
  {
    id: 6,
    title: "Cloud Data Analytics",
    description:
      "Through partnerships with AWS, Azure, and GCP, we provide scalable cloud-based analytics solutions tailored to your organization’s needs.",
    icon: Cloud, // cloud-based analytics
  },
  {
    id: 7,
    title: "Advanced Analytics & AI Integration",
    description:
      "We integrate AI and machine learning models into analytics frameworks for smarter predictions, automation, and real-time insights.",
    icon: Bot, // AI & automation
  },
];

const aiModels = [
  {
    id: 1,
    icon: <Brain className="text-[#82cb15] h-[20px] w-[20px] strokeWidth={2}" />,
    title: "Descriptive Analytics",
    description:
      "We summarize historical data into clear insights, helping businesses understand past trends, performance, and patterns.",
  },
  {
    id: 2,
    icon: (
      <ImageIcon className="text-[#82cb15] h-[20px] w-[20px] strokeWidth={2}" />
    ),
    title: "Diagnostic Analytics",
    description:
      "We uncover the root causes behind trends and anomalies in your data, enabling informed corrective actions.",
  },
  {
    id: 3,
    icon: <Mic className="text-[#82cb15] h-[20px] w-[20px] strokeWidth={2}" />,
    title: "Predictive Analytics",
    description:
      "We build predictive models to forecast demand, customer behavior, and future outcomes to support proactive strategies.",
  },
  {
    id: 4,
    icon: (
      <Palette className="text-[#82cb15] h-[20px] w-[20px] strokeWidth={2}" />
    ),
    title: "Prescriptive Analytics",
    description:
      "Our experts design prescriptive frameworks that recommend optimal actions based on predictive insights and business constraints.",
  },
  {
    id: 5,
    icon: <Bot className="text-[#82cb15] h-[20px] w-[20px] strokeWidth={2}" />,
    title: "Big Data Analytics",
    description:
      "We harness structured and unstructured big data to derive insights that improve efficiency, customer engagement, and innovation.",
  },
];

export default function DataSciencePage() {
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
    <>
      {/* Left Content */}
      <div
        ref={sectionRef}
        className="flex-col mt-24 py-16 px-6 md:px-20 relative z-10 gap-y-3 mx-auto max-w-lg justify-center items-center flex"
      >
        <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter text-center flex flex-wrap items-center justify-center">
          <span className="flex items-center">Data Science & Analytics</span>
        </h4>
        <p className="text-md text-neutral-500 max-w-2xl mx-auto text-center mb-6">
          Harness the power of data science and analytics to automate workflows,
          enhance decision-making, and drive innovation for sustainable business
          growth.
        </p>
        <AnimatedButton
          text="Let's Talk"
          onClick={() => {
            bookCall();
          }}
        />
      </div>
      <div className="relative z-10 bg-white py-40 px-6 md:px-14">

        <div className="flex flex-col gap-y-4">
          <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight w-fit relative">
            Our service
          </span>
          <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2 relative">
            Data Science & Analytics Services
          </h4>
          <p className="text-md text-neutral-500 max-w-2xl">
            As one of the globally recognized data science consulting
            companies, we specialize in offering tailored analytics solutions designed
            to drive innovation and take your business to greater heights.
          </p>
        </div>

        {/* Desktop view */}
        <div className="hidden mt-10 overflow-hidden border border-[0.6px] shadow-sm md:grid md:grid-cols-2 rounded-3xl p-4">
          {/* Left list */}
          <div className="custom-scroll w-full bg-white text-md text-black max-h-[450px] overflow-y-auto md:p-8">
            <ul className="divide-y divide-white/30 space-y-2">
              {services.map((service) => (
                <li
                  key={service.id}
                  className={`px-6 py-6 relative text-black cursor-pointer transition rounded-xl ${
                    active.id === service.id
                      ? "font-semibold bg-gray-100"
                      : "hover:bg-gray-50"
                  }`}
                  onClick={() => setActive(service)}
                >
                  <span className="absolute text-[2rem] right-4 top-4">{`0${service.id}`}</span>
                  {service.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Right content */}
          <div className="flex flex-col p-8 md:p-12 bg-[#82cb15] border rounded-[1.75rem]">
            <div className="flex flex-col items-start gap-3">
              <active.icon className="text-white" />
              <h4 className="font-semibold text-xl md:text-4xl dark:text-black text-white tracking-tighter mb-2">
                {active.title}
              </h4>
            </div>
            <p className="text-md text-white max-w-2xl">{active.description}</p>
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
        <div className="flex flex-col items-center w-full px-6 py-16">
          <div className="grid w-full max-w-6xl grid-cols-1 gap-10 text-center md:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-[1.75rem] flex flex-col gap-2 items-start"
              >
                <h2 className="text-[2rem] font-bold">
                  {counts[index]}
                  {stat.suffix || "+"}
                </h2>
                <p className="text-[#0000008f] text-left text-sm leading-relaxed">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        {/* ---------- AI Models Section ---------- */}
        <section className="py-40 px-4 md:px-20 relative bg-white z-10">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left (Sticky) */}
            <div className="flex flex-col gap-y-4 items-start sticky top-[7.25rem]">
              <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2 max-w-lg">
                Analytics Models We Utilize for Your Business
              </h4>
              <p className="text-md text-neutral-500 max-w-xl">
                We harness the capabilities of modern analytics models to build
                efficient and robust business solutions that drive innovation and
                intelligent decision-making.
              </p>
            </div>

            {/* Right (Scrollable) */}
            <div className="flex flex-col gap-4">
              {aiModels.map((model) => (
                <div
                  key={model.id}
                  className="flex flex-col gap-4 pb-6 relative h-40"
                >
                  <div className="flex items-center gap-3 relative">
                    {model.icon}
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

        <div className="w-full py-40 bg-black">
          <div className="px-4 mx-auto max-w-7xl flex flex-col gap-y-4">
            {/* Heading */}
            <h4 className="font-semibold text-xl md:text-4xl dark:text-black text-white tracking-tighter mb-2 max-w-lg">
              Industries We Transform with Our Custom Data Science Solutions
            </h4>
            {/* Subheading */}
            <p className="text-md text-white/80 max-w-xl">
              No matter your business domain or industry, we develop tailored
              data science solutions that enhance your offerings, automate
              processes, and unlock new growth opportunities through intelligent
              data analysis, prediction, and process optimization.
            </p>

            {/* Grid */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-[2px] overflow-hidden">
              {industries.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center justify-center gap-1 p-6 transition-color hover:bg-white/10 group rounded-md cursor-pointer"
                  >
                    <div className="flex text-white items-center justify-center p-3 rounded-lg">
                      <Icon className="size={20} h-[20px] w-[20px] strokeWidth={2}" />
                    </div>
                    <p className="text-sm text-white md:text-base">
                      {item.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <section className="py-40">
          <div className="px-4 mx-auto max-w-7xl flex flex-col gap-y-4">
            {/* Heading */}
            <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2 max-w-lg">
              Know Why Leaders Make Us Their Go-To Data Science & Analytics Company
            </h4>
            <p className="text-md text-neutral-500 max-w-xl">
              With our custom Data Science and Analytics services, we enable
              businesses to embark on a transformative journey while paving the
              way to unparalleled growth and innovation.
            </p>

            {/* Content */}
            <Component projects={features} />
          </div>
        </section>

        <section className="w-full py-40 bg-white relative z-10">
          {/* Main Heading */}
          <div className="relative w-[90%] max-w-6xl px-10 py-16 rounded-[3rem] bg-[#132301] ring-1 ring-white/20 border flex flex-col items-center justify-center mx-auto gap-y-3">
            <h4 className="font-semibold text-xl md:text-4xl dark:text-black text-white tracking-tighter max-w-3xl text-center">
              98% of global executives trust Data Science & Analytics to design
              their business strategies for the next 3–5 years
            </h4>
            <p className="text-md text-[#FFFFFFCC] max-w-2xl mx-auto mb-6">
              Unlock the transformative power of Data Science & Analytics with Lomma
            </p>
            <AnimatedButton text="Connect with a Data Expert" />
          </div>
        </section>
      </div>
    </>
  );
}
