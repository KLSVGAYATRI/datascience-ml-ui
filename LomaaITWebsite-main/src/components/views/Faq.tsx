"use client";

import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AnimatedButton } from "../Button/AnimatedButton";

const FAQ_ITEMS = [
  {
    id: "1",
    question: "What services does Lomaa IT Solutions offer?",
    answer:
      "We offer a wide range of IT services including web development, mobile app development, UI/UX design, cloud solutions, DevOps, software consulting, digital transformation services , etc..",
  },
  {
    id: "2",
    question: "How do you ensure the quality of your solutions?",
    answer:
      "Quality is our top priority. We follow industry best practices, use automated testing, conduct regular code reviews, and involve clients in every step of the development process.",
  },
  {
    id: "3",
    question: "How long does it take to complete a project?",
    answer:
      "Timelines depend on the project scope. Small websites may take 1–3 weeks, while larger systems can take several months. We provide a detailed project timeline after understanding your requirements.",
  },
  {
    id: "4",
    question: "What industries do you serve?",
    answer:
      "We serve startups, small businesses, and enterprises across various industries including healthcare, finance, e-commerce, education, real estate, and logistics.",
  },
  {
    id: "5",
    question: "Do you offer post-launch support?",
    answer:
      "Yes! We provide ongoing support and maintenance packages to keep your software running smoothly and up to date after launch.",
  },
  {
    id: "6",
    question: "Can you help with upgrading or fixing an existing system?",
    answer:
      "Absolutely. We specialize in system upgrades, performance optimization, and code refactoring to enhance or rescue existing projects.",
  },
  {
    id: "8",
    question: "How can I get started with Lomaa IT Solutions?",
    answer:
      "You can start by reaching out via our contact form, email, or a scheduled consultation. We’ll discuss your needs, goals, and provide a free proposal tailored for you.",
  },
  {
    id: "10",
    question: "Can you handle both small and large projects?",
    answer:
      "Yes, we cater to startups, SMBs, and enterprises. Whether it's a small landing page or a full-scale enterprise solution, we deliver with the same dedication.",
  },
  {
    id: "11",
    question: "How do you communicate during a project?",
    answer:
      "We use tools like Slack, Microsoft Teams, Zoom, and project management platforms such as Jira, Trello, or Asana to ensure smooth collaboration and updates.",
  },
  {
    id: "12",
    question: "What makes Lomaa IT Solutions different from others?",
    answer:
      "We focus on innovation, transparency, and client satisfaction. Our agile methodology ensures faster delivery while maintaining top-notch quality.",
  },
  {
  id: "15",
  question: "What project management methodology do you follow?",
  answer:
    "We primarily follow Agile and Scrum methodologies, allowing us to deliver projects in iterations, adapt to changes quickly, and keep you involved throughout the process.",
}

];

const Component = () => {
  return (
    <section className="relative z-10 bg-white py-40">
      <div className="container mx-auto px-6 md:px-20">
        <div className="grid md:grid-cols-2 md:gap-12 xl:gap-16">
          <div className="flex flex-col gap-y-4 items-start">
            <div className="flex-1 sticky top-[6.25rem] h-fit">
              <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight">
                FAQs
              </span>
              <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2 max-w-72">
                Have questions,{" "}
                <span className="text-[#82cb15]">We got answers.</span>
              </h4>
              <p className="text-md text-neutral-500 pb-4 max-w-lg">
                Need help with something? Here are our most frequently asked
                questions.
              </p>
            </div>

            <div className="bg-gray-50 rounded-[1.75rem] p-[1.75rem] flex flex-col gap-5 w-full items-start relative">
              <div className="flex flex-col gap-2">
                <span className="text-md font-medium">
                  Can't find your answer?
                </span>
                <span className="text-xs text-neutral-500">
                  Get in touch with our support team, they a re friendly!
                </span>
              </div>
              <AnimatedButton text="Contact us" />
            </div>
          </div>
          <Accordion type="multiple" className="w-full">
            {FAQ_ITEMS.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="text-left hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Component;
