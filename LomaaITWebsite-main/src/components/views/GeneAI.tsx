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
  Sparkles,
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

const features = [
  {
    title: "Expert Generative AI Team",
    description:
      "Our team of AI specialists brings deep expertise in generative AI, delivering custom solutions that generate high-quality text, images, audio, and video tailored to your business goals.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=60",
  },
  {
    title: "Collaborative AI Development",
    description:
      "As a leading generative AI company, we prioritize transparent collaboration. We work closely with your team, providing frequent updates, incorporating feedback, and ensuring your AI solutions align perfectly with your objectives.",
    image:
      "https://www.trueanthem.com/wp-content/uploads/2023/05/human-and-AI-collaboration-scaled.jpeg",
  },
  {
    title: "Cutting-Edge AI Solutions",
    description:
      "We design innovative generative AI solutions that automate content creation, enhance customer experiences, and unlock new business opportunities across industries.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=60",
  },
  {
    title: "Ongoing AI Optimization",
    description:
      "Our team ensures your generative AI systems stay ahead of the curve with continuous updates, model fine-tuning, and proactive maintenance to deliver optimal performance and reliability.",
    image:
      "https://th.bing.com/th/id/OIP.YN3JmG6baQZdT0APzhWw0AHaEd?w=290&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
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
  { value: 2, label: "Years into Delivering Innovative AI Solutions" },
  { value: 10, label: "Tech Experts under One Roof" },
  { value: 20, label: "Successfully Delivered Digital Products" },
  { value: 98, label: "Client Success & Retention Rate", suffix: "%" },
];

// ---------- Services Section Data ----------
const services = [
  {
    id: 1,
    title: "Generative AI Model Development",
    description:
      "We design and train powerful generative AI models, including large language models (LLMs), diffusion models, and GANs, tailored to your business needs for text, image, audio, or video generation.",
    icon: Sparkles, // creativity, generative power
  },
  {
    id: 2,
    title: "Generative AI Model Replication",
    description:
      "Our team helps replicate and fine-tune existing generative AI models to match your unique requirements, ensuring faster deployment while maintaining high performance and accuracy.",
    icon: Copy, // replication / duplication
  },
  {
    id: 3,
    title: "Model Integration and Deployment",
    description:
      "We integrate generative AI models seamlessly into your workflows, products, or platforms, ensuring scalability, security, and real-time performance in production environments.",
    icon: ServerCog, // integration & deployment
  },
  {
    id: 4,
    title: "Generative AI Engineering",
    description:
      "Our experts engineer end-to-end generative AI solutions, from data preparation to model optimization, delivering reliable systems that meet enterprise-grade standards.",
    icon: Settings2, // engineering, fine-tuning
  },
  {
    id: 5,
    title: "AI-Powered Automation",
    description:
      "We enable businesses to leverage generative AI for process automation, including content creation, chatbots, design generation, and personalized customer experiences.",
    icon: Workflow, // automation & processes
  },
  {
    id: 6,
    title: "Generative AI as a Service (GAIaaS)",
    description:
      "Through strategic partnerships with cloud leaders like AWS, Azure, and GCP, we deliver scalable and secure generative AI solutions as a service, giving you access to state-of-the-art AI without infrastructure complexity.",
    icon: Cloud, // cloud-based AI services
  },
  {
    id: 7,
    title: "AI Model Operations (AIOps)",
    description:
      "We implement AIOps practices to monitor, maintain, and continuously improve your generative AI models, ensuring reliability, compliance, and long-term efficiency.",
    icon: Wrench, // operations, monitoring, maintenance
  },
];

// ---------- AI Models Section Data ----------
const aiModels = [
  {
    id: 1,
    icon: (
      <Brain className="text-blue-500 size={20} h-[20px] w-[20px] strokeWidth={2}" />
    ),
    title: "GPT",
    description:
      "Through our generative AI development services, we help businesses integrate the capabilities of GPT-3, GPT-3.5, and GPT-4 into their applications to enable natural language processing, create conversations, and develop intelligent chatbots.",
  },
  {
    id: 2,
    icon: (
      <ImageIcon className="text-blue-500 size={20} h-[20px] w-[20px] strokeWidth={2}" />
    ),
    title: "DALL-E",
    description:
      "With our specialized knowledge in DALL-E, we assist businesses in creating and regenerating plausible images. We leverage DALL-E’s zero-shot reasoning to create unique and compelling visuals, helping businesses enhance their design processes and explore new possibilities in digital content creation.",
  },
  {
    id: 3,
    icon: (
      <Mic className="text-blue-500 size={20} h-[20px] w-[20px] strokeWidth={2}" />
    ),
    title: "Whisper",
    description:
      "As a leading AI consulting company, our experts utilize the power of Whisper to enable businesses with speech recognition, language identification, translation, and multilingual communication capabilities.",
  },
  {
    id: 4,
    icon: (
      <Palette className="text-blue-500 size={20} h-[20px] w-[20px] strokeWidth={2}" />
    ),
    title: "Midjourney",
    description:
      "With MidJourney, an AI-powered image generator, we enable businesses to enhance their creative endeavors and bring a unique artistic touch to their projects, creating visuals that resonate with their audience.",
  },
  {
    id: 5,
    icon: (
      <Bot className="text-blue-500 size={20} h-[20px] w-[20px] strokeWidth={2}" />
    ),
    title: "Bard",
    description:
      "By integrating Bard, a chatbot powered by LaMDA, organizations can improve customer experiences through personalized and seamless interactions, whether for inquiries, support, or tailored recommendations.",
  },
];

export default function AIPage() {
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
      <div className="text-gray-900 bg-white">
        <section
          className="flex flex-col items-center justify-center w-full px-6 py-32 text-center md:py-44"
          ref={sectionRef}
        >
          <h1 className="text-xl font-bold leading-tight text-black md:text-6xl">
            <span className="text-[#82CB15]"> Generative AI </span> Powered{" "}
            <br /> Business Solutions
          </h1>
          <p className="max-w-3xl mt-6 text-gray-700 text-md md:text-md">
            Leverage cutting-edge artificial intelligence to automate workflows,
            enhance decision-making, and accelerate digital transformation for
            your business growth.
          </p>
          <br />
          <Button
            size="lg"
            variant="outline"
            className="group rounded-full p-[20px]"
          >
            <span className="px-2 py-1">Talk to Our AI Experts</span>
          </Button>
        </section>

        {/* ---------- clients Section ---------- */}

        <section id="companies" className="relative z-10 pt-1 pb-24 bg-white ">
          <div className="container mx-auto ">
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

        {/* ---------- Services Section ---------- */}
        <div className="px-4 py-10 text-gray-900 bg-white md:px-20">
          <h1 className="text-xl font-bold leading-tight md:text-4xl md:w-[60%]">
            Our Custom Range of
            <span className="text-[#82CB15]">
              {" "}
              Generative AI Consulting
            </span>{" "}
            Services
          </h1>
          <p className="max-w-4xl mt-4 text-gray-600">
            As one of the globally recognized generative AI consulting
            companies, we specialize in offering tailored GenAI solutions
            designed to foster creativity, enhance automation, and take your
            business to greater heights.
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
                  <active.icon className="text-blue-500" />
                </div>
                <h3 className="text-xl font-bold md:text-2xl">
                  {active.title}
                </h3>
              </div>
              <p className="mt-4 text-gray-700 sm:text-sm">
                {active.description}
              </p>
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

        {/* ---------- AI Models Section ---------- */}
        <section className="px-6 py-20 bg-transparent md:px-20">
          <div className="grid items-start gap-12 mx-auto md:grid-cols-2 max-w-7xl">
            {/* Left (Sticky) */}
            <div className="flex flex-col gap-y-4 md:sticky md:top-[6.25rem] pr-4">
              <h2 className="text-xl font-bold text-black md:text-4xl">
                <span className="text-[#82CB15]">AI Models </span> We Utilize
                for Your Business
              </h2>
              <p className="max-w-lg mt-6 text-gray-700">
                We harness the capabilities of top AI models to build efficient
                and robust business solutions that unlock innovation and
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
                    <div className="p-3 bg-blue-100 rounded-lg">
                      {model.icon}
                    </div>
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
              Custom
              <span className="text-[#82CB15]"> Generative AI Solutions </span>
            </h2>
            {/* Subheading */}
            <p className="max-w-3xl mt-6">
              No matter your business domain or industry, we develop tailored
              generative AI solutions that enhance your offerings, automate
              processes, and unlock new growth opportunities through intelligent
              content, image, and data generation.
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
            <h2 className="text-xl font-bold leading-tight md:text-4xl">
              Know Why Leaders Make Us Their Go-To <br />
              <span className="text-[#82CB15]">
                Generative AI Development Company
              </span>
            </h2>
            <p className="max-w-3xl mt-6">
              With our custom Generative AI development services, we enable
              businesses to embark on a transformative journey while paving the
              way to unparalleled growth and innovation.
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
          <h2 className="max-w-3xl text-xl font-semibold leading-snug sm:text-3xl md:text-4xl">
            <span className="font-bold ">98% of global executives</span> trust{" "}
            <br />
            <span className="font-bold text-[#82CB15]">
              Generative AI models
            </span>{" "}
            to design their business strategies for the next{" "}
            <span className="font-bold text-[#82CB15]">3–5 years</span>
          </h2>

          {/* Subheading */}
          <p className="mt-4 text-sm text-gray-600 sm:text-lg">
            Unlock the transformative power of Generative AI services with Lomma
          </p>

          {/* Button */}
          <button className="flex items-center gap-2 px-6 py-3 mt-8 transition border border-gray-500 rounded-lg hover:bg-gray-100">
            Connect with an AI Expert
            <span className="ml-1">→</span>
          </button>
        </section>
      </div>
    </>
  );
}
