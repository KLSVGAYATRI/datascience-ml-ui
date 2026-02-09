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
  Copy,
  ServerCog,
  Settings2,
  Workflow,
  Cloud,
  Wrench,
  Satellite,
} from "lucide-react";
import { IconGoogleMaps } from "../Icons/IconGoogleMaps";
import { FaStar } from "react-icons/fa";
import { companies } from "../models/navbarLinks";
import IconTerms from "@/icons/IconTerms";
import { AnimatedButton } from "../Button/AnimatedButton";
import { bookCall } from "@/lib/utils";

const features = [
  {
    icon: "Globe",
    title: "Expert Machine Learning Team",
    description:
      "Our team of ML specialists brings deep expertise in machine learning, delivering custom solutions that generate high-quality insights, predictions, and automation tailored to your business goals.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=60",
  },
  {
    icon: "Rocket",
    title: "Collaborative ML Development",
    description:
      "As a leading machine learning company, we prioritize transparent collaboration. We work closely with your team, providing frequent updates, incorporating feedback, and ensuring your ML solutions align perfectly with your objectives.",
    image:
      "https://images.unsplash.com/photo-1551836022-4c4c79ecde17?auto=format&fit=crop&w=600&q=60",
  },
  {
    icon: "Globe",
    title: "Cutting-Edge ML Solutions",
    description:
      "We design innovative machine learning solutions that automate workflows, enhance customer experiences, and unlock new business opportunities across industries.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=60",
  },
  {
    icon: "LifeBuoy",
    title: "Ongoing ML Optimization",
    description:
      "Our team ensures your machine learning systems stay ahead of the curve with continuous updates, model fine-tuning, and proactive maintenance to deliver optimal performance and reliability.",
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
  { value: 2, label: "Years into Delivering Innovative ML Solutions" },
  { value: 10, label: "Tech Experts under One Roof" },
  { value: 20, label: "Successfully Delivered Digital Products" },
  { value: 98, label: "Client Success & Retention Rate", suffix: "%" },
];

// ---------- Services Section Data ----------
const services = [
  {
    id: 1,
    title: "Machine Learning Model Development",
    description:
      "We design and train powerful ML models, including supervised, unsupervised, and reinforcement learning models, tailored to your business needs for prediction, classification, and automation.",
    icon: Brain, // ML, intelligence
  },
  {
    id: 2,
    title: "ML Model Replication",
    description:
      "Our team helps replicate and fine-tune existing machine learning models to match your unique requirements, ensuring faster deployment while maintaining high performance and accuracy.",
    icon: Copy, // replication/duplication
  },
  {
    id: 3,
    title: "Model Integration and Deployment",
    description:
      "We integrate ML models seamlessly into your workflows, products, or platforms, ensuring scalability, security, and real-time performance in production environments.",
    icon: ServerCog, // deployment & integration
  },
  {
    id: 4,
    title: "Machine Learning Engineering",
    description:
      "Our experts engineer end-to-end ML solutions, from data preparation to model optimization, delivering reliable systems that meet enterprise-grade standards.",
    icon: Settings2, // engineering & optimization
  },
  {
    id: 5,
    title: "AI-Powered Automation with ML",
    description:
      "We enable businesses to leverage ML for process automation, including predictive analytics, recommendation engines, chatbots, and personalized customer experiences.",
    icon: Workflow, // automation & processes
  },
  {
    id: 6,
    title: "Machine Learning as a Service (MLaaS)",
    description:
      "Through strategic partnerships with cloud leaders like AWS, Azure, and GCP, we deliver scalable and secure ML solutions as a service, giving you access to state-of-the-art AI without infrastructure complexity.",
    icon: Cloud, // cloud-based MLaaS
  },
  {
    id: 7,
    title: "ML Model Operations (MLOps)",
    description:
      "We implement MLOps practices to monitor, maintain, and continuously improve your ML models, ensuring reliability, compliance, and long-term efficiency.",
    icon: Wrench, // operations & maintenance
  },
];

// ---------- AI Models Section Data ----------
const aiModels = [
  {
    id: 1,
    icon: (
      <Brain className="text-[#82cb15] h-[20px] w-[20px] strokeWidth={2}" />
    ),
    title: "Supervised Learning",
    description:
      "We help businesses build supervised learning models for tasks such as classification, regression, and predictive analytics to improve business decision-making.",
  },
  {
    id: 2,
    icon: (
      <ImageIcon className="text-[#82cb15] h-[20px] w-[20px] strokeWidth={2}" />
    ),
    title: "Unsupervised Learning",
    description:
      "We assist organizations in leveraging clustering, dimensionality reduction, and anomaly detection techniques to uncover patterns and insights in large datasets.",
  },
  {
    id: 3,
    icon: <Mic className="text-[#82cb15] h-[20px] w-[20px] strokeWidth={2}" />,
    title: "Reinforcement Learning",
    description:
      "Our experts implement reinforcement learning models to enable intelligent decision-making systems for automation, robotics, and process optimization.",
  },
  {
    id: 4,
    icon: (
      <Palette className="text-[#82cb15] h-[20px] w-[20px] strokeWidth={2}" />
    ),
    title: "Deep Learning",
    description:
      "We build deep learning models for image recognition, natural language processing, and advanced analytics to empower businesses with cutting-edge ML capabilities.",
  },
  {
    id: 5,
    icon: <Bot className="text-[#82cb15] h-[20px] w-[20px] strokeWidth={2}" />,
    title: "Natural Language Processing (NLP)",
    description:
      "By integrating NLP models, we enable businesses to improve customer interactions, sentiment analysis, and text-based automation for better engagement and insights.",
  },
];

export default function MLPage() {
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
  // (rest of your code remains the same — unchanged except content above)
  // ...
  return (
    <>
      {/* Left Content */}
      <div
        ref={sectionRef}
        className="flex-col mt-24 py-16 px-6 md:px-20 relative z-10 gap-y-3 mx-auto max-w-lg justify-center items-center flex"
      >
        <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter text-center flex flex-wrap items-center justify-center">
          <span className="flex items-center">Machine Learning</span>
        </h4>
        <p className="text-md text-neutral-500 max-w-2xl mx-auto text-center mb-6">
          Harness the potential of machine learning to automate workflows,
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
            Machine Learning Services
          </h4>
          <p className="text-md text-neutral-500 max-w-2xl">
            As one of the globally recognized machine learning consulting
            companies, we specialize in offering tailored ML solutions designed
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
                Machine Learning Models We Utilize for Your Business
              </h4>
              <p className="text-md text-neutral-500 max-w-xl">
                We harness the capabilities of top machine learning models to
                build efficient and robust business solutions that drive
                innovation and intelligent automation.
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
              Industries We Transform with Our Custom Machine Learning Solutions
            </h4>
            {/* Subheading */}
            <p className="text-md text-white/80 max-w-xl">
              No matter your business domain or industry, we develop tailored
              machine learning solutions that enhance your offerings, automate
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
              Know Why Leaders Make Us Their Go-To Machine Learning Development
              Company
            </h4>
            <p className="text-md text-neutral-500 max-w-xl">
              With our custom Machine Learning development services, we enable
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
              98% of global executives trust Machine Learning models to design
              their business strategies for the next 3–5 years
            </h4>
            <p className="text-md text-[#FFFFFFCC] max-w-2xl mx-auto mb-6">
              Unlock the transformative power of Machine Learning services with
              Lomma
            </p>
            <AnimatedButton text="Connect with an ML Expert" />
          </div>
        </section>
      </div>
    </>
  );
}
