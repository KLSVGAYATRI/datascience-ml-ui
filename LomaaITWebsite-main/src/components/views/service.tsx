"use client";

import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import {
  FiGlobe,
  FiSmartphone,
  FiVolume2,
  FiCloud,
  FiPenTool,
  FiTag,
  FiCheckCircle,
} from "react-icons/fi";
import { HiOutlineBriefcase, HiOutlineLightBulb } from "react-icons/hi";
import { LuRocket } from "react-icons/lu";
import { MdOutlineIntegrationInstructions } from "react-icons/md";
import { IconType } from "react-icons/lib";
import { motion } from "motion/react";
import { LinkPreview } from "../ui/link-preview";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { IconHightlighter } from "../Icons/IconHighlighter";
import { IconInsights } from "@/icons/IconInsights";

type TabKey = "core" | "value" | "exclusive" | "innovative";

interface Service {
  icon: IconType;
  title: string;
  description: string;
  link: string;
  previewImages: {
    url: string;
    img: string;
  }[];
}

const servicesData: Record<TabKey, Service[]> = {
  core: [
    {
      icon: FiGlobe,
      title: "Web Development",
      description: "Building secure and scalable business websites.",
      link: "/web-development",
      previewImages: [
        {
          url: "https://i.pinimg.com/736x/e6/ec/e4/e6ece4bc2ee39e14ec03994ebbe7fe44.jpg",
          img: "/webdev2.png",
        },
        {
          url: "https://i.pinimg.com/1200x/cd/e1/15/cde1153dd272707a562eacfc96b41367.jpg",
          img: "/webdev1.png",
        },
      ],
    },
    {
      icon: FiSmartphone,
      title: "App Development",
      description: "Delivering smart mobile apps for all industries.",
      link: "/app-development",
      previewImages: [
        {
          url: "https://www.designveloper.com/wp-content/uploads/2019/11/Pharmagy-Medical-App-Sketchapp.jpg",
          img: "/appdev1.jpg",
        },
        {
          url: "https://images.ui8.net/uploads/mobile-mockup-51_1668418688289.png",
          img: "/appdev2.png",
        },
      ],
    },
    {
      icon: FiVolume2,
      title: "Digital Marketing",
      description: "Boosting brand visibility across global online platforms.",
      link: "/digital-marketing",
      previewImages: [
        {
          url: "https://i.pinimg.com/736x/f9/f6/e6/f9f6e67936b2e42ac7c3f0be1871ed4c.jpg",
          img: "/digitalma1.png",
        },
        {
          url: "https://i.pinimg.com/736x/a2/40/b9/a240b9eeea502e668795184f100c1b1f.jpg",
          img: "/digitalma2.png",
        },
      ],
    },
    {
      icon: FiCloud,
      title: "Cloud & DevOps",
      description: "Scalable, secure, and efficient cloud management.",
      link: "/cloud-devops",
      previewImages: [
        {
          url: "https://www.knownhost.com/blog/wp-content/uploads/2020/02/Web-Hosting-Info-Graphic.png",
          img: "/clouddev1.jpg",
        },
        {
          url: "https://img.freepik.com/premium-photo/3d-cloud-computing-illustration-hosting-technology-with-electronic-devices_843415-6189.jpg",
          img: "/clouddev2.jpg",
        },
      ],
    },
  ],
  value: [
    {
      icon: FiPenTool,
      title: "UI/UX Design",
      description: "Beautiful and user-friendly designs.",
      link: "/ui-ux-design",
      previewImages: [
        {
          url: "https://images.ui8.net/uploads/preview-3_1754494858679.jpg",
          img: "/uiux1.jpg",
        },
        {
          url: "https://s3.amazonaws.com/ui8-images/uploads/video/bento-preview_1706251705261.mp4",
          img: "/uiux2.jpg",
        },
      ],
    },
    {
      icon: FiTag,
      title: "Branding",
      description: "Your brand is more than just a logo – it's your story and promise to customers. We help you tell it clearly and attractively",
      link: "/branding",
      previewImages: [
        {
          url: "https://i.pinimg.com/736x/d0/1b/0c/d01b0c3ed973cde3799e69d36dcf36f1.jpg",
          img: "/brandimg1.svg",
        },
        { url: "https://ui8-bento-landing.vercel.app/", img: "/brandimg2.svg" },
      ],
    },
    {
      icon: FiCheckCircle,
      title: "QA & Testing",
      description: "Complete software testing for quality assurance.",
      link: "/qa-testing",
      previewImages: [
        {
          url: "https://i.pinimg.com/1200x/e7/0f/ec/e70fec314c08c715cecc86af22444e2a.jpg",
          img: "/testimg1.png",
        },
        {
          url: "https://i.pinimg.com/736x/08/7b/fa/087bfa46f04b0dd59af21bea5f9a170d.jpg",
          img: "/testimg2.png",
        },
      ],
    },
  ],
  exclusive: [
    {
      icon: HiOutlineBriefcase,
      title: "BPO & KPO Services",
      description:
        "Supporting businesses with professional process management.",
      link: "/bpo-kpo",
      previewImages: [
        {
          url: "https://www.strangehelix.bio/product/osler",
          img: "/bpokpo1.svg",
        },
        { url: "https://business-host.surge.sh", img: "/bpokpo2.svg" },
      ],
    },
    {
      icon: MdOutlineIntegrationInstructions,
      title: "SAP Solutions",
      description:
        "Real-time data access and analysis empower businesses to make more informed decisions. ",
      link: "/sap-solutions",
      previewImages: [
        {
          url: "https://i.pinimg.com/1200x/52/86/80/5286804ff8f115ec14f217573d8e2db8.jpg",
          img: "/sapimg1.svg",
        },
        {
          url: "https://i.pinimg.com/1200x/45/2a/97/452a97c2e355344757aee72d44a00166.jpg",
          img: "/sapimg2.svg",
        },
      ],
    },
  ],
  innovative: [
    {
      icon: LuRocket,
      title: "MVP Development",
      description: "Transforming ideas into working digital products fast.",
      link: "/mvp-development",
      previewImages: [
        {
          url: "https://i.pinimg.com/736x/df/0b/b6/df0bb6495cbaa1d8002edcea89b4e1f5.jpg",
          img: "/mvpdev1.png",
        },
        {
          url: "https://i.pinimg.com/1200x/cb/ec/fd/cbecfdf2157c390b8fc90135da7d06ef.jpg",
          img: "/mvpdev2.png",
        },
      ],
    },
    {
      icon: HiOutlineLightBulb,
      title: "Tech Consulting & Audit",
      description: "Ensuring technology compliance and operational success.",
      link: "/tech-consulting",
      previewImages: [
        { url: "https://td-lovera.framer.website", img: "/techimg1.svg" },
        { url: "https://crypgo-lp.framer.website", img: "/techimg2.svg" },
      ],
    },
  ],
};

const tabLabels: Record<TabKey, string> = {
  core: "Core services",
  value: "Value services",
  exclusive: "Exclusive services",
  innovative: "Innovative Offerings",
};

function Servicelist(): React.ReactNode {
  const renderServiceGrid = (services: Service[]) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-24">
      {services.map((service, idx) => {
        const Icon = service.icon;

        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 h-full flex flex-col"
          >
            <Link href={service.link}>
              <Icon className="mb-4 text-black" size={24} strokeWidth={2} />
              <h3 className="text-lg font-semibold text-[#050505e0] mb-2">
                {service.title}
              </h3>
              <p className="text-[#0000008f] text-sm leading-relaxed flex-grow mb-4">
                {service.description}
              </p>

              {/* Preview Images Section */}
              <div className="mt-auto">
                <div className="flex gap-2 text-xs relative">
                  {service.previewImages.map((preview, previewIdx) => (
                    <LinkPreview
                      key={previewIdx}
                      url={preview.url}
                      className={cn(
                        "text-blue-600 hover:text-blue-800 font-medium transition-colors"
                      )}
                    >
                      <Image
                        src={preview.img}
                        alt="preview image"
                        width={100}
                        height={100}
                        className="object-contain"
                      />
                    </LinkPreview>
                  ))}
                </div>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );

  return (
    <section className="py-10 px-4 md:px-20 bg-gray-100 rounded-[3rem] relative z-10 mt-40 mb-16" id="services">
      <div className="flex flex-col gap-y-2 items-center relative">
        <IconInsights className="absolute left-0" />
        <span className="text-xs bg-gray-50 rounded px-[6px] py-1 inline-block tracking-tight">
          Services
        </span>
        <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2 relative">
          <IconHightlighter className="absolute -top-[.5rem] -left-[1rem]" />
          Our Services: 
          <span className="text-[#82cb15]"> Building Your Digital Future</span>
        </h4>
        <p className="text-md text-neutral-500 max-w-2xl mb-12">
          Here are some of my recent projects showcasing my skills and
          experience.
        </p>

        {/* Modern Tabs */}
        <Tabs defaultValue="core" className="w-full">
          <TabsList className="grid w-full grid-cols-4 max-w-2xl" shape="pill">
            <TabsTrigger value="core">{tabLabels.core}</TabsTrigger>
            <TabsTrigger value="value">{tabLabels.value}</TabsTrigger>
            <TabsTrigger value="exclusive">{tabLabels.exclusive}</TabsTrigger>
            <TabsTrigger value="innovative">{tabLabels.innovative}</TabsTrigger>
          </TabsList>

          <TabsContent value="core">
            <div className="mt-10 text-left rounded-2xl bg-[#82cb15cc] p-6 lg:p-16">
              <h4 className="font-semibold text-xl md:text-2xl text-white tracking-tighter mb-2">
                {tabLabels.core}
              </h4>
              <p className="text-md text-white pb-4">
                These essential services form the foundation of your digital
                success — from development to delivery.
              </p>
              {renderServiceGrid(servicesData.core)}
            </div>
          </TabsContent>

          <TabsContent value="value">
            <div className="mt-10 text-left rounded-2xl bg-[#8b045c] p-6 lg:p-16">
              <h4 className="font-semibold text-xl md:text-2xl text-white tracking-tighter mb-2">
                {tabLabels.value}
              </h4>
              <p className="text-md text-white pb-4">
                These value-added services enhance your digital presence and
                user experience.
              </p>
              {renderServiceGrid(servicesData.value)}
            </div>
          </TabsContent>

          <TabsContent value="exclusive">
            <div className="mt-10 text-left rounded-2xl bg-[#02693e] p-6 lg:p-16">
              <h4 className="font-semibold text-xl md:text-2xl text-white tracking-tighter mb-2">
                {tabLabels.exclusive}
              </h4>
              <p className="text-md text-white pb-4">
                Specialized services that give you a competitive edge in your
                industry.
              </p>
              {renderServiceGrid(servicesData.exclusive)}
            </div>
          </TabsContent>

          <TabsContent value="innovative">
            <div className="mt-10 text-left rounded-2xl bg-muted/70 p-6 lg:p-16">
              <h4 className="font-semibold text-xl md:text-2xl dark:text-white text-black tracking-tighter mb-2">
                {tabLabels.innovative}
              </h4>
              <p className="text-md text-neutral-500 pb-4">
                Cutting-edge solutions that drive innovation and transform your
                business.
              </p>
              {renderServiceGrid(servicesData.innovative)}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

export default Servicelist;
