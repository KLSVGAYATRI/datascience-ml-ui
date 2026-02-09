

export interface ILinks {
    id: number; 
    title: string; 
    href: string
}

export const links: ILinks[] = [
  {
    id: 1,
    title: "Home",
    href: "/",
  },
  {
    id: 2,
    title: "About us",
    href: "/about",
  },
  {
    id: 3,
    title: "Services",
    href: "/services",
  },
  {
    id: 4,
    title: "Blog",
    href: "/blog",
  },
  {
    id: 5,
    title: "Clients",
    href: "/clients",
  },
  {
    id: 6,
    title: "Contact",
    href: "/contact",
  },
];

export interface ICarouselItem {
    id: number
    url: string,
    desc: string
}

export interface ITempCarouselItem {
    id: number
    url: string,
    desc: string
    height?: number
}

export const tempCarouselItems: ITempCarouselItem[] = [
  {
    id: 1,
      url: "/carousel1.jpeg",
    desc: "Vercel Logo",
    height: 100,
  },
  {
    id: 2,
    url: "/lomaa1.jpg",
    desc: "Next.js Logo",
  },
  {
    id: 3,
    url: "/window.svg",
    desc: "window Logo",
  },
  {
    id: 4,
    url: "/globe.svg",
    desc: "globe Logo",
  },
  {
    id: 5,
    url: "/window.svg",
    desc: "Vercel Logo",
  },
  {
    id: 6,
    url: "/next.svg",
    desc: "Next.js Logo",
  },
  
];

export const data = [
  {
    category: "Universal Reach & Accessibility",
    title: "IT Solutions for Every Dream",
    src: "/carousel1.jpeg",
    content: 'We turn your ideas into powerful digital realities, no matter your background.',
  },
  {
    category: "Expertise & Innovation",
    title: "Innovation, Simplified",
    src: "/carousel2.jpeg",
    content: 'Our experts build smart, secure, and scalable digital products for your future.',
  },
  {
    category: "Impact & Results",
    title: "Real Results, Real Growth",
    src: "/carousel3.jpeg",
    content: 'We craft solutions that drive measurable success and transform businesses.',
  },
  {
    category: "Client-First Approach & Partnership",
    title: "Your Vision, Our Mission",
    src: "/carousel4.jpeg",
    content: 'Partner with a team committed to your success and lasting support.',
  },
  {
    category: "Speed & Efficiency",
    title: "Your Ideas, Launched Faster",
    src: "/carousel5.jpeg",
    content: 'Agile development and expert teams deliver your digital products quickly and efficiently.',
  },
  {
    category: "Scalability & Future-Proofing",
    title: "Built for Tomorrow's Growth",
    src: "/carousel6.jpeg",
    content: 'Secure, scalable, and intelligent solutions designed to evolve with your business.',
  },
];

export const companies = [
  {
    logo: "/aacharya_n_university.svg",
  },
  {
    logo: "/tirupati.svg",
  },
  {
    logo: "/gvt_of_ap.svg",
  },
  {
    logo: "/tirupati_authority.svg",
  },
  {
    logo: "/health_care.svg",
  },
  {
    logo: "/apeita.svg",
  },
  {
    logo: "/3_lions.svg",
  },
  {
    logo: "/apita.svg",
  },
  {
    logo: "/skill_ap_apssdc.svg",
  },
  {
    logo: "/apnrts.svg",
  },
  {
    logo: "/great_seal.svg",
  },
  {
    logo: "/seal_of_the_state.svg",
  },
  {
    logo: "/Allscripts.svg",
  },
  {
    logo: "/kisanbarath.svg",
  },
  {
    logo: "/cgi.svg",
  },
  {
    logo: "/takeda.svg",
  },
  {
    logo: "/virtusa.svg",
  },
  {
    logo: "/voltari.svg",
  },
  {
    logo: "/7_ELEVEN.svg",
  },
  {
    logo: "/visakhapatnam_port.svg",
  },
  {
    logo: "/ddd.svg",
  },
  {
    logo: "/conduent.svg",
  },
  {
    logo: "/vins.svg",
  },
  {
    logo: "/FinMon_360.svg",
  },
  {
    logo: "/adarsh_clg.svg",
  },
];
