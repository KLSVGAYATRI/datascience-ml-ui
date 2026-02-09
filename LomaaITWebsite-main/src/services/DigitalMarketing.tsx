"use client";

import React from "react";
import { PlayCircle } from "lucide-react";
import Image from "next/image";
import {
 Globe, HeartPulse, BookText, ShoppingBag, UsersRound,
  Utensils, Truck, Home,SearchCheck, MailSearch, BrainCog, BadgeDollarSign, Link2
} from "lucide-react";
import { FiCheck } from "react-icons/fi";

 
// Updated feature list for digital marketing impact
const featuresList = [
  "3X increase in qualified leads",
  "200% ROI on ad spend",
  "70% better customer targeting",
  "65% boost in brand visibility",
  "40% rise in organic traffic",
];

// Updated industries list for digital marketing services
const industries = [
  {
    icon: <Globe className="h-[20px] w-[20px]  stroke-[2]" />,
    title: "E-commerce",
    description:
      "Drive online sales with tailored PPC, SEO, and conversion strategies designed to grow your store.",
  },
  {
    icon: <HeartPulse className="h-[20px] w-[20px]  stroke-[2]" />,
    title: "Healthcare",
    description:
      "Reach more patients with HIPAA-compliant campaigns, medical SEO, and healthcare-focused strategies.",
  },
  {
    icon: <BookText className="h-[20px] w-[20px] stroke-[2]" />,
    title: "Education",
    description:
      "Engage students and parents with digital campaigns, content marketing, and lead generation funnels.",
  },
  {
    icon: <ShoppingBag className="h-[20px] w-[20px]  stroke-[2]" />,
    title: "Retail",
    description:
      "Boost foot traffic and online orders with location-based ads, email marketing, and social engagement.",
  },
  {
    icon: <UsersRound className="h-[20px] w-[20px] stroke-[2]" />,
    title: "Social Platforms",
    description:
      "Grow communities and influence with advanced social media strategies, engagement tracking, and content planning.",
  },
  {
    icon: <Utensils className="h-[20px] w-[20px] stroke-[2]" />,
    title: "Food & Beverage",
    description:
      "Increase reservations and reviews with campaigns focused on local search, ads, and Instagram visibility.",
  },
  {
    icon: <Truck className="h-[20px] w-[20px]  stroke-[2]" />,
    title: "Logistics",
    description:
      "Promote B2B logistics solutions with targeted LinkedIn ads, lead capture strategies, and performance SEO.",
  },
  {
    icon: <Home className="h-[20px] w-[20px] stroke-[2]" />,
    title: "Real Estate",
    description:
      "Generate quality leads with property marketing, PPC campaigns, email drip strategies, and virtual tours.",
  },
];
// Updated tech stack for digital marketing tools
const techStack = [
  {
    icon: <SearchCheck className="h-[20px] w-[20px] text-black-300" />,
    title: "SEO Tools",
    description: "We use Ahrefs, SEMrush, and Google Search Console to optimize your visibility and organic growth.",
  },
  {
    icon: <MailSearch className="h-[20px] w-[20px]  text-black-300" />,
    title: "Marketing Automation",
    description: "Tools like HubSpot and Mailchimp help us streamline communication and boost customer engagement.",
  },
  {
    icon: <BrainCog className="h-[20px] w-[20px]  text-black-300" />,
    title: "AI-Powered Analytics",
    description: "Utilizing platforms like ChatGPT and GA4 to predict behavior, optimize content, and personalize strategy.",
  },
  {
    icon: <BadgeDollarSign className="h-[20px] w-[20px]  text-black-300" />,
    title: "Ad Platforms",
    description: "We manage campaigns on Google Ads, Meta Ads, and LinkedIn to ensure maximum paid media ROI.",
  },
  {
    icon: <Link2 className="h-[20px] w-[20px]  text-black-300" />,
    title: "CRM Integration",
    description: "CRMs like Salesforce and Zoho help us connect your campaigns to your sales funnel in real-time.",
  },
];

// Updated core features for digital marketing agency
const features = [
  {
    number: "01",
    title: "360° Digital Strategy",
    description:
      "From social media to paid ads, we tailor comprehensive campaigns to elevate your brand online.",
  },
  {
    number: "02",
    title: "Content That Converts",
    description:
      "We create compelling blogs, videos, and ad copy designed to inform, inspire, and drive action.",
  },
  {
    number: "03",
    title: "SEO & SEM Expertise",
    description:
      "With proven keyword research and PPC strategies, we increase both traffic and ROI efficiently.",
  },
  {
    number: "04",
    title: "Data-Driven Decisions",
    description:
      "Our analytics-first approach ensures that every dollar you spend is optimized for measurable growth.",
  },
  {
    number: "05",
    title: "Omnichannel Campaigns",
    description:
      "We connect your brand with audiences across platforms—Google, Meta, email, and more.",
  },
];

const DigitalMarketingSection: React.FC = () => {
  return (
    <>
      {/* Keep everything below exactly as in your original layout, only content is changed */}

      <section className="text-black mt-20 py-20 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-2xl w-full">
          <h2 className="text-2xl font-bold tracking-tight md:text-6xl">
            <span>Digital Marketing</span>
            <br />
            <span>Services</span>
          </h2>
          <p className="text-xl font-light mt-2">
            Amplifying your digital presence through strategic marketing
            campaigns. We help brands grow by leveraging data, creativity, and
            omnichannel platforms tailored to your audience.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            {[
              "SERVICES",
              "SEARCH MARKETING",
              "SOCIAL MEDIA",
              "FULL-FUNNEL STRATEGIES",
              "TECH TOOLS",
              "EMAIL & AUTOMATION",
              "WHY CHOOSE US",
              "PORTFOLIO",
              "FAQ",
            ].map((label) => (
              <button
                key={label}
                className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block hover:bg-gray-300 transition"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full max-w-md">
          <Image
            src="/digital-hero.svg" // Replace with digital marketing illustration
            alt="Digital Marketing Illustration"
            width={500}
            height={500}
            className="w-full h-auto"
          />
        </div>
      </section>

     {/* Stats Section */}
<section className="py-16 px-6 md:px-20 bg-gray-10 text-center">
  <h3 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2">
    Our Digital Marketing Impact
  </h3>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-gray-800">
    <div className="border-gray-300 rounded-lg p-6">
      <p className="text-6xl md:text-6xl lg:text-6xl font-bold mb-2 text-center">200+</p>
      <p className="text-sm text-muted-foreground text-center">Campaigns Executed</p>
    </div>
    <div className="border-gray-300 rounded-lg p-6">
      <p className="text-6xl md:text-6xl lg:text-6xl font-bold mb-2 text-center">98%</p>
      <p className="text-sm text-muted-foreground text-center">Client Retention</p>
    </div>
    <div className="border-gray-300 rounded-lg p-6">
      <p className="text-6xl md:text-6xl lg:text-6xl font-bold mb-2 text-center">300%</p>
      <p className="text-sm text-muted-foreground text-center">Average ROI Growth</p>
    </div>
  </div>
</section>

{/* Features Section */}
<section className="px-6 py-12 md:px-14 bg-white">
  <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block  lg:ml-48">
    Our Features
  </span>
  <h4 className="font-semibold text-xl md:text-4xl mt-2 dark:text-white text-black mb-4 lg:ml-48">
    Digital Marketing That Drives Real Results
  </h4>
  <p className="text-md text-neutral-500 max-w-2xl pb-4 lg:ml-48">
    From targeted SEO to ROI-boosting PPC and content strategies, our digital marketing approach ensures your brand connects, converts, and scales. Whether you're launching or expanding, our campaigns align with your business objectives.
  </p>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[250px]">
    {features.map((feature, index) => {
      const layoutMap = [
        "col-span-2",
        "row-span-2 py-14",
        "col-span-1 ",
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
            <span className="text-md  border border-gray-300 bg-gray-100 rounded-full px-3.5 py-2">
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

{/* Industries Section */}
<section className="bg-white py-20 px-6">
  <div className="max-w-7xl mx-auto">
    <div className="mb-12">
      <h4 className="font-semibold text-xl md:text-4xl mt-2 dark:text-white text-black mb-4">
        Industries We Empower with Our Marketing Expertise
      </h4>
      <p className="text-md text-neutral-500 max-w-2xl pb-4">
        As a leading digital marketing agency, we help businesses across diverse sectors increase brand awareness, generate leads, and drive growth with powerful, customized strategies. Here's who we work with:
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

{/* Tech Stack Section */}
<section className="px-6 py-12 md:px-14 bg-white">
  <div className="mb-10">
    <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block">
      Tech Stack
    </span>
    <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black mt-3">
      Our Digital Marketing Tool Stack
    </h4>
    <p className="text-md text-neutral-500 max-w-2xl pb-4">
      We utilize an industry-leading toolset to track, optimize, and deliver high-performing campaigns. From analytics to automation, every tool is selected to improve ROI and efficiency.
    </p>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[200px] gap-6">
    {techStack.map((item, index) => {
      const spanMap = [
        "col-span-1",
        "row-span-1",
        "row-span-2",
        "row-span-1",
        "col-span-1 row-span-1",
      ];
      const spanClass = spanMap[index % spanMap.length] || "col-span-1";

      return (
        <div
          key={index}
          className={`bg-gray-100 p-6 rounded-xl shadow-sm hover:shadow-md transition-all ${spanClass}`}
        >
          <div className="mb-4">{item.icon}</div>
          <h3 className=" text-sm text-gray-800 mb-2">
            {item.title}
          </h3>
          <p className="text-gray-600 text-sm">{item.description}</p>
        </div>
      );
    })}
  </div>
</section>

{/* Final CTA Panel */}
<div className="bg-white min-h-screen flex items-center justify-center px-4">
  <div className="max-w-7xl w-full rounded-xl overflow-hidden flex flex-col md:flex-row border h-[400px]">
    <div className="bg-gray-100 text-black md:w-[58%] w-full flex items-center justify-center p-8">
      <div className="max-w-lg">
        <h2 className="text-xl md:text-2xl font-bold leading-snug mb-2">
          Ready to boost your brand and maximize your digital reach?
        </h2>
        <p className="text-sm font-semibold mb-2">
          Here’s what you can expect:
        </p>
        <p className="text-xs text-gray-500 font-semibold mb-2">
          Campaign Highlights:
        </p>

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
          Get Started
        </button>
      </div>
    </div>

    {/* Image Panel */}
    <div className="md:w-[42%] w-full h-full">
      <img
        src="/digital.svg" // Update to reflect a marketing-relevant image
        alt="Promo"
        className="w-full h-full object-cover md:rounded-r-xl"
      />
    </div>
  </div>
</div>

    </>
  );
};

export default DigitalMarketingSection;
