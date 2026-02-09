import React from "react";
import { FaEnvelope, FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
// import { NameClip } from "../clip/NameClip";

interface Footer7Props {
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
  };
  sections?: Array<{
    title: string;
    links: Array<{ name: string; href: string }>;
  }>;
  description?: string;
  socialLinks?: Array<{
    icon: React.ReactElement;
    href: string;
    label: string;
  }>;
  copyright?: string;
  legalLinks?: Array<{
    name: string;
    href: string;
  }>;
}

const defaultSections = [
  {
    title: "Home",
    links: [
      { name: "Home", href: "/#home" },
      { name: "Why Lomaa", href: "/#whylomaa" },
      { name: "Services", href: "/#services" },
      { name: "Technologies", href: "/#our-tech-stack" },
      { name: "Process", href: "/#ourprocess" },
      { name: "Branches", href: "/#branches" },
    ],
  },

  {
    title: "Services",
    links: [
      { name: "UI/UX Design", href: "/ui-ux-design" },
      { name: "Web Development", href: "/web-development" },
      { name: "Digital Marketing", href: "/digital-marketing" },
      { name: "Branding", href: "/branding" },
      { name: "More ...", href: "/#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "/about" },
      // { name: "Team", href: "#" },
      // { name: "Blog", href: "#" },
      // { name: "Careers", href: "#" },
      // { name: "Contact Us", href: "#" },
    ],
  },
  // {
  //   title: "Client",
  //   links: [
  //     { name: "Clients", href: "#" },
  //     { name: "Testimonials", href: "#" },
  //   ],
  // },
];

const defaultSocialLinks = [
  { icon: <FaEnvelope className="size-5" />, href: "mailto:hr@lomaait.com", label: "Mail" },
  { icon: <FaInstagram className="size-5" />, href: "https://www.instagram.com/lomaa_it", label: "Instagram" },
  { icon: <FaLinkedin className="size-5" />, href: "https://www.linkedin.com/company/lomaa-it-solution/posts/?feedView=all", label: "LinkedIn" }
];

const defaultLegalLinks = [
  { name: "Terms and Conditions", href: "/terms-and-conditions" },
  { name: "Privacy Policy", href: "/privacy-policy" },
];

export const Footer7 = ({
  logo = {
    url: "https://www.lomaait.com",
    src: "/logo.png",
    alt: "logo",
    title: "LomaaIT.com",
  },
  sections = defaultSections,
  description = "We turn your ideas into real products using the right technology. We helps you build and grow your ideas.",
  socialLinks = defaultSocialLinks,
  copyright = "© lomaait.com. All rights reserved.",
  legalLinks = defaultLegalLinks,
}: Footer7Props) => {
  return (
    <section className="py-[10rem] pb-5 mb-8 mx-4 relative">
      <div
        className="relative z-10"
        style={{
          lineHeight: "0.75em",
          fontSize: "431.7531679220827px",
          letterSpacing: "-0.06em",
          fontWeight: "700",
          fontFamily: "Satoshi, Satoshi Placeholder, sans-serif",
          mask: "linear-gradient(0deg, rgba(0, 0, 0, 0) 55%, rgb(0, 0, 0) 129%)",
          userSelect: "none",
          pointerEvents: "none",
          textAlign: "center",
          overflow: "visible",
          color: "#82cb15",
          bottom: "0",
          left: "0",
          right: "0",
          top: "-2rem",
          position: "absolute",
        }}
      >
        Lomaa
      </div>
      <div className="container mx-auto relative z-20">
        {/* <NameClip /> */}
        <div className="flex w-full flex-col justify-between gap-10 lg:flex-row lg:items-start lg:text-left">
          <div className="flex w-full flex-col justify-between gap-4 lg:items-start">
            {/* Logo */}
            <div className="items-center lg:justify-start">
              <a href={logo.url}>
                <img
                  src={logo.src}
                  alt={logo.alt}
                  title={logo.title}
                  className="h-20"
                />
              </a>
            </div>
            <p className="max-w-[70%] text-sm text-muted-foreground">
              {description}
            </p>
            <ul className="flex items-center space-x-6 text-muted-foreground">
              {socialLinks.map((social, idx) => (
                <li key={idx} className="font-medium hover:text-primary">
                  <a target="_blank" href={social.href} aria-label={social.label}>
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid w-full gap-3 md:grid-cols-4 lg:gap-8">
            {sections.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-4 font-medium text-sm">{section.title}</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {section.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <a
                        className="text-sm group text-muted-foreground hover:text-foreground flex items-center"
                        href={link.href}
                      >
                        {link.name}
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-all duration-300 opacity-0 group-hover:opacity-100"
                        >
                          <path
                            d="M6.1584 3.13508C6.35985 2.94621 6.67627 2.95642 6.86514 3.15788L10.6151 7.15788C10.7954 7.3502 10.7954 7.64949 10.6151 7.84182L6.86514 11.8418C6.67627 12.0433 6.35985 12.0535 6.1584 11.8646C5.95694 11.6757 5.94673 11.3593 6.1356 11.1579L9.565 7.49985L6.1356 3.84182C5.94673 3.64036 5.95694 3.32394 6.1584 3.13508Z"
                            fill="currentColor"
                            fillRule="evenodd"
                            clipRule="evenodd"
                          ></path>
                        </svg>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-4 border-t py-8 text-sm text-muted-foreground md:flex-row md:items-center md:text-left">
          <p className="order-2 lg:order-1">{copyright}</p>
          <ul className="order-1 flex flex-col gap-2 md:order-2 md:flex-row">
            {legalLinks.map((link, idx) => (
              <li key={idx} className="hover:text-primary">
                <a href={link.href}> {link.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
