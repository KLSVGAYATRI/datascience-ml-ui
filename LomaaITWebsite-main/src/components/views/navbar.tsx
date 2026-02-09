"use client";
import {
  Navbar,
  NavBody,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { bookCall, cn } from "@/lib/utils";
import {
  ChevronDown,
  Laptop,
  Tablet,
  Megaphone,
  Server,
  Palette,
  Tag,
  Bug,
  Users,
  BarChart,
  Rocket,
  Lightbulb,
  Info,
  Linkedin,
  LucideProps,
  Instagram,
} from "lucide-react";
import React, { useState } from "react";
import { motion } from "motion/react";
import { AnimatedButton } from "../Button/AnimatedButton";

type NavItem = {
  name: string;
  link: string;
  dropdown?: {
    section: string;
    items: {
      title: string;
      description?: string;
      link?: string;
      icon: React.ForwardRefExoticComponent<
        Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
      >;
    }[];
  }[];
};

function NavbarDemo() {
  const navItems: NavItem[] = [
    {
      name: "Services",
      link: "#",
      dropdown: [
        {
          section: "Core Services",
          items: [
            {
              title: "Web Development",
              description: "Building secure and scalable business websites.",
              icon: Laptop,
              link: "/web-development",
            },
            {
              title: "App Development",
              description: "Delivering smart mobile apps for all industries.",
              icon: Tablet,
              link: "/app-development",
            },
            {
              title: "Digital Marketing",
              description:
                "Boosting brand visibility across global online platforms.",
              icon: Megaphone,
              link: "/digital-marketing",
            },
            {
              title: "Cloud & DevOps",
              description: "Scalable, secure, and efficient cloud management.",
              icon: Server,
              link: "/cloud-devops",
            },
          ],
        },
        {
          section: "Value Additions",
          items: [
            {
              title: "UI/UX Design",
              description: "Beautiful and user-friendly designs.",
              icon: Palette,
              link: "/ui-ux-design",
            },
            {
              title: "Branding",
              description:
                "Your brand is more than just a logo – it's your story and promise to customers. We help you tell it clearly and attractively",
              icon: Tag,
              link: "/branding",
            },
            {
              title: "QA & Testing",
              description: "Complete software testing for quality assurance.",
              icon: Bug,
              link: "/qa-testing",
            },
          ],
        },
        {
          section: "Exclusive Services",
          items: [
            {
              title: "BPO & KPO Services",
              description:
                "Supporting businesses with professional process management.",
              icon: Users,
              link: "/bpo-kpo",
            },
            {
              title: "SAP Solutions",
              description: "Optimizing workflows with advanced SAP support.",
              icon: BarChart,
              link: "/sap-solutions",
            },
          ],
        },
        {
          section: "Innovative Offerings",
          items: [
            {
              title: "MVP Development",
              description:
                "Transforming ideas into working digital products fast.",
              icon: Rocket,
              link: "/mvp-development",
            },
            {
              title: "Tech Consulting & Audit",
              description:
                "Ensuring technology compliance and operational success.",
              icon: Lightbulb,
              link: "/tech-consulting",
            },
          ],
        },
      ],
    },
    // {
    //   name: "Projects",
    //   link: "#projects",
    // },
    {
      name: "Company",
      link: "#",
      dropdown: [
        {
          section: "Our Company",
          items: [
            {
              title: "About",
              description: "Learn more about our mission and team.",
              icon: Info,
              link: "/about",
            },
            // {
            //   title: "Careers",
            //   description: "Join our amazing team and grow with us.",
            //   icon: UserPlus,
            // },
            // {
            //   title: "Customer Stories",
            //   description: "Insights, tips, and news from our experts.",
            //   icon: BookOpen,
            // },
          ],
        },
        {
          section: "Social Media",
          items: [
            {
              title: "LinkedIn",
              link: "https://www.linkedin.com/company/lomaa-it-solution/posts/?feedView=all",
              // description: "Follow us for updates and networking.",
              icon: Linkedin,
            },
            {
              title: "Instagram",
              link: "https://www.instagram.com/lomaa_it/",
              // description: "Watch our latest videos and tutorials.",
              icon: Instagram,
            },
          ],
        },
      ],
    },
    // {
    //   name: "Clients",
    //   link: "#clients",
    // },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const toggleMobileDropdown = (name: string) => {
    setMobileDropdown(mobileDropdown === name ? null : name);
  };

  return (
    <div className="md:relative w-full">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo />
          <div className="flex gap-6 items-center">
            <motion.div
              onMouseLeave={() => setHovered(null)}
              className={cn(
                "absolute inset-0 hidden flex-1 flex-row items-center justify-center space-x-2 text-sm font-medium text-zinc-600 transition duration-200 hover:text-zinc-800 lg:flex lg:space-x-2"
              )}
            >
              {navItems.map((item, idx) => (
                <div
                  onMouseEnter={() => setHovered(idx)}
                  key={`link-${idx}`}
                  className="relative group px-4 py-2 text-neutral-600 dark:text-neutral-300"
                >
                  {hovered === idx && (
                    <motion.div
                      layoutId="hovered"
                      className="absolute inset-0 h-full w-full rounded-full bg-gray-100 dark:bg-neutral-800"
                    />
                  )}
                  <a
                    href={item.link}
                    className="flex text-sm items-center gap-1 text-neutral-800 dark:text-neutral-200 hover:text-primary transition relative z-20 font-normal"
                  >
                    {item.name}
                    {item.dropdown && (
                      <ChevronDown className="group-hover:rotate-180 relative top-[1px] ml-1 h-3 w-3 transition duration-200" />
                    )}
                  </a>

                  {/* Desktop Dropdown */}
                  {item.dropdown && item.name == "Services" && (
                    <div
                      className="invisible opacity-0 p-2 fixed top-full left-0 mt-2 w-full bg-white dark:bg-neutral-600 rounded-[1.75rem] shadow-lg border border-neutral-200 dark:border-neutral-700
  group-hover:visible group-hover:opacity-100 transition-all duration-200 ease-in-out"
                    >
                      <div className="grid grid-cols-4">
                        {item.dropdown.map((section, sectionIdx) => (
                          <div
                            key={sectionIdx}
                            data-value={section.section
                              .split(" ")
                              .join("")
                              .toLowerCase()}
                            className={cn(
                              "p-4 data-[value=coreservices]:bg-[#82cb15] dark:data-[value=coreservices]:bg-neutral-700 data-[value=coreservices]:rounded-[1.25rem] group"
                            )}
                          >
                            <div
                              className={cn(
                                "mb-3 text-xs font-medium text-neutral-700 dark:text-neutral-300 group-data-[value=coreservices]:text-white"
                              )}
                            >
                              {section.section}
                            </div>
                            <div className="flex flex-col gap-2">
                              {section.items.map((service, serviceIdx) => {
                                const Icon = service.icon;
                                return (
                                  <a
                                    key={serviceIdx}
                                    href={service.link}
                                    className="group/service flex gap-2 hover:bg-neutral-100 dark:hover:bg-gray-600 group-data-[value=coreservices]:hover:bg-white/10 p-2 rounded-md transition"
                                  >
                                    <span>
                                      <Icon className="h-4 text-neutral-600 dark:text-neutral-400 group-data-[value=coreservices]:text-white group-hover/service:text-black" />
                                    </span>
                                    <div>
                                      <h6 className="text-xs font-medium text-gray-900 dark:text-white group-data-[value=coreservices]:text-white group-hover/service:translate-x-1 transition-all duration-300">
                                        {service.title}
                                      </h6>
                                      <p className="text-xs text-gray-500 dark:text-neutral-400 group-data-[value=coreservices]:text-white/80 group-hover/service:translate-x-1 transition-all duration-300">
                                        {service.description}
                                      </p>
                                    </div>
                                    <svg
                                      width="15"
                                      height="15"
                                      viewBox="0 0 15 15"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                      className="h-4 w-4 group-hover/service:translate-x-1 transition-all duration-300 opacity-0 group-hover/service:opacity-100 self-center mr-2 shrink-0"
                                    >
                                      <path
                                        className="group-data-[value=coreservices]:fill-white"
                                        d="M6.1584 3.13508C6.35985 2.94621 6.67627 2.95642 6.86514 3.15788L10.6151 7.15788C10.7954 7.3502 10.7954 7.64949 10.6151 7.84182L6.86514 11.8418C6.67627 12.0433 6.35985 12.0535 6.1584 11.8646C5.95694 11.6757 5.94673 11.3593 6.1356 11.1579L9.565 7.49985L6.1356 3.84182C5.94673 3.64036 5.95694 3.32394 6.1584 3.13508Z"
                                        fill="currentColor"
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                      ></path>
                                    </svg>
                                  </a>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Desktop Company Dropdown */}
                  {item.dropdown && item.name === "Company" && (
                    <div
                      className="invisible opacity-0 p-2 fixed top-full mt-2 max-w-xl bg-white dark:bg-neutral-800 rounded-[1.75rem] shadow-lg border border-neutral-200 dark:border-neutral-700
                    group-hover:visible group-hover:opacity-100 transition-all duration-200 ease-in-out"
                    >
                      <div className="grid grid-cols-2">
                        {item.dropdown.map((section, sectionIdx) => (
                          <div
                            data-value={section.section
                              .split(" ")
                              .join("")
                              .toLowerCase()}
                            key={sectionIdx}
                            className="p-4 data-[value=socialmedia]:bg-gray-100 data-[value=socialmedia]:rounded-[1.25rem] group"
                          >
                            <div className="mb-3 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                              {section.section}
                            </div>
                            <div className="flex flex-col gap-2">
                              {section.items.map((service, serviceIdx) => {
                                const Icon = service.icon;
                                return (
                                  <a
                                    key={serviceIdx}
                                    href={service.link}
                                    className="group/media flex gap-2 p-2 hover:bg-gray-100 dark:hover:bg-neutral-700 rounded-md transition"
                                  >
                                    <span>
                                      <Icon className="h-4" />
                                    </span>
                                    <div>
                                      <h6 className="text-xs font-medium text-gray-900 dark:text-white group-hover/media:translate-x-1 transition-all duration-300">
                                        {service.title}
                                      </h6>
                                      {service.description && (
                                        <p className="text-xs text-gray-500 dark:text-neutral-400 group-hover/media:translate-x-1 transition-all duration-300">
                                          {service.description}
                                        </p>
                                      )}
                                    </div>
                                    <svg
                                      width="15"
                                      height="15"
                                      viewBox="0 0 15 15"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                      className="h-4 w-4 group-hover/media:translate-x-1 transition-all duration-300 opacity-0 group-hover/media:opacity-100 self-center mr-2 shrink-0 ml-auto"
                                    >
                                      <path
                                        className=""
                                        d="M6.1584 3.13508C6.35985 2.94621 6.67627 2.95642 6.86514 3.15788L10.6151 7.15788C10.7954 7.3502 10.7954 7.64949 10.6151 7.84182L6.86514 11.8418C6.67627 12.0433 6.35985 12.0535 6.1584 11.8646C5.95694 11.6757 5.94673 11.3593 6.1356 11.1579L9.565 7.49985L6.1356 3.84182C5.94673 3.64036 5.95694 3.32394 6.1584 3.13508Z"
                                        fill="currentColor"
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                      ></path>
                                    </svg>
                                  </a>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          </div>
          <AnimatedButton
            text="Get in touch"
            onClick={() => {
              bookCall();
            }}
          />
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navItems.map((item, idx) => (
              <div key={`mobile-link-${idx}`} className="flex flex-col w-full">
                <button
                  onClick={() => toggleMobileDropdown(item.name)}
                  className="flex text-sm justify-between items-center py-2 text-neutral-800 dark:text-neutral-200 w-full"
                >
                  {item.name}
                  {item.dropdown && (
                    <ChevronDown
                      className={`w-3 h-3 transition duration-200 ${
                        mobileDropdown === item.name ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>

                {item.dropdown && mobileDropdown === item.name && (
                  <div className="pl-4 flex flex-col gap-y-4">
                    {item.dropdown.map((section, sectionIdx) => (
                      <div key={sectionIdx}>
                        <h4 className="text-sm mb-2 font-semibold text-neutral-700 dark:text-neutral-300">
                          {section.section}
                        </h4>
                        {section.items.map((service, serviceIdx) => (
                          <a
                            key={serviceIdx}
                            href={service.link}
                            className="block py-1 text-sm text-neutral-500 dark:text-neutral-400"
                          >
                            {service.title}
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="flex w-full flex-col gap-4 mt-4">
              <NavbarButton
                onClick={() => setIsMobileMenuOpen(false)}
                variant="primary"
                className="w-full"
              >
                Book a call
              </NavbarButton>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </div>
  );
}

export default NavbarDemo;
