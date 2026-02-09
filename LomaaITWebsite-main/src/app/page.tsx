"use client";
import { Button } from "@/components/ui/button";
import IdeaCTA from "@/components/views/LetsBuild";
import OurProcess from "@/components/views/OurProcess";
import WorldMapDemo from "@/components/views/map";
import Others from "@/components/views/OtherServices";
import WhyLomaa from "@/components/views/Why";
import Component from "@/components/views/Faq";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";
import { data, companies } from "@/components/models/navbarLinks";
import { FaStar } from "react-icons/fa";
import { StatsSection } from "@/components/views/stats";
import { IconGoogleMaps } from "@/components/Icons/IconGoogleMaps";
import SocialTestimonials from "@/components/views/Text";
import Servicelist from "@/components/views/service";
import { AnimatedButton } from "@/components/Button/AnimatedButton";
import { IconIdea } from "@/icons/IconIdea";
import { IconRocket } from "@/icons/IconRocket";
import { IconUserGroup } from "@/components/Icons/IconUserGroup";
import OurTechStack from "@/components/views/OurTechStack";
import { bookCall } from "@/lib/utils";

export default function Home() {
  const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <div className="px-4 md:px-8">
      <div className="bg-white" id="home">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(226, 232, 240, 0.4) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(226, 232, 240, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: "20px 30px",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)",
          }}
        ></div>
        <div className="relative z-10">
          <div className="flex-col gap-y-6 mx-auto max-w-lg pt-[8rem]">
            <div className="h-8 px-3 flex items-center rounded-full border mx-auto w-fit text-xs mb-6 relative gap-2 bg-white">
              <div className="w-4 h-4 flex items-center justify-center">
                <div className="will-change-transform rounded-full bg-[#82cb15] animate-ping-custom w-1 h-1 absolute"></div>
                <div
                  className="rounded-full w-2 h-2 bg-[#82cb15]"
                  style={{
                    boxShadow: "rgba(55, 189, 142, 0.25) 0px 0px 0px 2px",
                  }}
                ></div>
              </div>
              Accepting projects
            </div>
            <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2 text-center flex flex-wrap items-center justify-center">
              <span className="flex items-center">
                Your Vision
                <span className="w-[1.25rem] h-[1.25rem] md:w-[2.25rem] md:h-[2.25rem] ml-1 inline-flex">
                  <IconIdea />
                </span>
                ,
              </span>
              <span>
                Our Expertise
                <span className="w-[1.25rem] h-[1.25rem] md:w-[2.25rem] md:h-[2.25rem] ml-1 inline-flex">
                  <IconRocket />
                </span>
                : <span className="text-[#82cb15]">High-Impact</span>
              </span>
              <span className="flex items-center">
                <span className="text-[#82cb15]">
                  IT Solutions for Everyone
                </span>

                <span className="w-[1.25rem] h-[1.25rem] md:w-[2.25rem] md:h-[2.25rem] ml-1 inline-flex">
                  <IconUserGroup />
                </span>
              </span>
            </h4>
            <p className="text-md text-neutral-500 max-w-2xl mx-auto pb-4 text-center">
              Transforming your ideas into secure, scalable, and intelligent
              digital products, no matter your background or industry. Let's
              build something amazing
            </p>
            <div className="flex flex-col md:flex-row items-center gap-4 mt-6 justify-center">
              <AnimatedButton
                text="Book a call"
                onClick={() => {
                  bookCall();
                }}
              />
              <Button
                onClick={() => {
                  window.location.href = "#services";
                }}
                size="lg"
                variant="outline"
                className="group rounded-full p-[10px]"
              >
                <span className="px-2 py-1">Explore Services</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 bg-white py-10">
        <Carousel items={cards} />
      </div>

      <section id="companies" className="relative z-10 bg-white pt-10 pb-24">
        <div className="container mx-auto">
          <div className="flex flex-col items-center text-center text-sm font-semibold">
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

          <div className="relative mt-6" id="companies-logos">
            <div className="grid grid-cols-2 place-items-center gap-2 md:grid-cols-4 xl:grid-cols-8 xl:gap-4">
              {companies.map((logo, idx) => (
                <img
                  width="120"
                  height="150"
                  key={idx}
                  src={logo.logo}
                  alt={logo.logo}
                  loading="lazy"
                  decoding="async"
                />
              ))}

              {/* Andhra Pradesh Medical Council */}
              <div className="flex flex-col items-center text-center">
                <img
                  className="h-20 w-40 object-contain"
                  alt="APMC Logo"
                  src="https://apmcfmg.aptonline.in/APMC/assets/images/apmclogo.jpg"
                />
                <span className="font-semibold text-center">
                  Andhra Pradesh Medical Council
                </span>
              </div>

              {/* Chhattisgarh Medical Council */}
              <div className="flex flex-col items-center text-center">
                <img
                  className="h-20 w-40 object-contain"
                  alt="CG Medical Council Logo"
                  src="https://cgmedicalcouncil.org/images/logo.gif"
                  loading="lazy"
                  decoding="async"
                />
                <span className="font-semibold text-center">
                  Chhattisgarh Medical Council
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyLomaa />
      <StatsSection />
      <Servicelist />
      <Others />
      <OurTechStack />
      <OurProcess />
      <IdeaCTA />
      <SocialTestimonials />
      <Component />
      <WorldMapDemo />
    </div>
  );
}
