"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ReactNode, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const Highlight = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <span
      className={cn(
        "bg-primary/90 p-1 py-0.5 font-light text-white dark:bg-cyan-600/20 dark:text-cyan-600",
        className
      )}
    >
      {children}
    </span>
  );
};

const testimonials = [
  {
    text: (
      <p>
        Lomaa IT has been instrumental in streamlining{" "}
        <Highlight> our healthcare solutions. </Highlight>
        Their precision and reliability make them a trusted technology partner.
      </p>
    ),
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    name: "Briana Patton",
    role: "Operations Manager",
  },
  {
    text: (
      <p>
        The team at Lomaa IT delivered secure, scalable solutions tailored to
        government needs.{" "}
        <Highlight>
          Their commitment to public sector efficiency is commendable
        </Highlight>
      </p>
    ),
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    name: "Bilal Ahmed",
    role: "IT Manager",
  },
  {
    text: (
      <p>
        <Highlight>
          Lomaa IT Solutions has been instrumental in enhancing our healthcare
          software platforms.
        </Highlight>{" "}
        Their expertise in health tech and seamless integration with our systems
        ensured greater efficiency and accuracy.
      </p>
    ),
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    name: "Saman Malik",
    role: "Customer Support Lead",
  },
  {
      text: (
        <p>
          The{" "}
          <Highlight>
            Lomaa team brought reliability and innovation to our digital
            infrastructure.{" "}
          </Highlight>
          Their quick turnaround times and scalable solutions have made a
          significant impact on our store operations.
        </p>
      ),
      image: "https://randomuser.me/api/portraits/men/4.jpg",
      name: "Omar Raza",
      role: "CEO",
    },
    {
      text: (
        <p>
          Lomaa delivered cutting-edge solutions with remarkable agility.{" "}
          <Highlight>
            Their team understands emerging technologies and executes with
            precision
          </Highlight>{" "}
        </p>
      ),
      image: "https://randomuser.me/api/portraits/women/5.jpg",
      name: "Zainab Hussain",
      role: "Project Manager",
    },
    {
        text: (
          <p>
            Lomaa IT Solutions exceeded{" "}
            <Highlight>
              our expectations with their technical capabilities and project
              management.
            </Highlight>{" "}
            They’re a valuable extension of our team.
          </p>
        ),
        image: "https://randomuser.me/api/portraits/women/6.jpg",
        name: "Aliza Khan",
        role: "Business Analyst",
      },
];

export function AboutHeroSection() {
  const [current, setCurrent] = useState(0);

  const nextTestimonial = () => {
    if (current < testimonials.length - 1) {
      setCurrent((prev) => prev + 1);
    }
  };

  const prevTestimonial = () => {
    if (current > 0) {
      setCurrent((prev) => prev - 1);
    }
  };

  const t = testimonials[current];

  return (
    <section id="hero">
      <div className="container mx-auto px-12 py-5 md:py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left side content */}
          <div className="space-y-2 p-10">
            <div className="text-center space-y-2 mx-auto lg:text-left lg:mx-0">
              <h1 className="text-2xl font-bold mb-2 md:text-5xl tracking-tighter lg:mx-0">
                About us
              </h1>
            </div>
            <p className="text-muted-foreground font-light mx-auto lg:mx-0">
              Lomaa IT Solutions is a forward-thinking technology company offering innovative IT services, 
              including software development, web and mobile apps, cloud solutions, and IT consulting. 
              With a focus on quality, innovation, and client success, 
              the company delivers tailored digital solutions that help businesses grow and thrive in the digital era.
            </p>
            <div className="flex justify-center lg:justify-start">
              <Button variant="default">Let's Talk</Button>
            </div>
          </div>

          {/* Right side carousel */}
          <div className="relative w-full max-w-md mx-auto">
            <div className="p-6 border rounded-lg shadow-md bg-white">
              <div className="flex items-center gap-3">
                <Image
                  src={t.image}
                  alt={t.name}
                  width={50}
                  height={50}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
              <div className="mt-4 text-gray-700">{t.text}</div>
            </div>

            {/* Controls below card */}
            <div className="flex justify-center items-center gap-6 mt-6">
              {/* Prev Button */}
              <button
                onClick={prevTestimonial}
                disabled={current === 0}
                className={`p-2 rounded-full border text-gray-700 transition
                  ${
                    current === 0
                      ? "border-gray-300 text-gray-300 cursor-not-allowed"
                      : "border-gray-400 hover:bg-gray-100"
                  }`}
              >
                <ArrowLeft size={20} />
              </button>

              {/* Next Button */}
              <button
                onClick={nextTestimonial}
                disabled={current === testimonials.length - 1}
                className={`p-2 rounded-full border text-gray-700 transition
                  ${
                    current === testimonials.length - 1
                      ? "border-gray-300 text-gray-300 cursor-not-allowed"
                      : "border-gray-400 hover:bg-gray-100"
                  }`}
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
