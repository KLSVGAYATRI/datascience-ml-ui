import IconBranding from "@/icons/Branding";
import IconWeb from "@/icons/Web";
import { ReactNode } from "react";

interface IServiceItem {
  icon: ReactNode;
  title: string;
  desc: string;
}

export const ServiceItems: IServiceItem[] = [
  {
    icon: <IconBranding />,
    title: "Branding",
    desc: "Branding is the at most important factor for any kind of business, Because only branding can make a business known to the common people.",
  },
  {
    icon: <IconWeb />,
    title: "Web Design & Development",
    desc: "We design your Company Website in an innovative manner housing all the services of your organisation.",
  },
  {
    icon: <IconBranding />,
    title: "Mobile App Development",
    desc: "Every service becomes user friendly when it meets with a mobile application. We design and develop mobile Application satisfying all the needs the client possess.",
  },
  {
    icon: <IconBranding />,
    title: "Digital Marketing",
    desc: "90% of all Users are now into digital media promoting their business and making their particular business a brand. We do promote all social media platforms and in all search engines.",
  },
  {
    icon: <IconBranding />,
    title: "SAP Services",
    desc: "To get idolized digital presence for Financial Analytical data with clearance authenticated security. We will make your presence with digitalization and globalization.",
  },
  {
    icon: <IconBranding />,
    title: "BPO and KPO Services",
    desc: "Nowadays re-appropriating is utilized by practically all divisions, global organizations, all ventures. BPO alludes to the redistributing of fringe exercises of the association.",
  },
];
