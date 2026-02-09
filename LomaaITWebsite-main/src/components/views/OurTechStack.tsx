import {
  SiReact,
  SiFlutter,
  SiFirebase,
  SiTailwindcss,
  SiExpress,
  SiNodedotjs,
  SiGithub,
  SiPrimevue,
  SiAngular,
  SiBootstrap,
  SiShadcnui,
  SiNestjs,
  SiNextdotjs,
  SiTypescript,
  SiPython,
  SiPhp,
  SiGo,
  SiGit,
  SiRust,
  SiCsdn,
  SiKotlin,
  SiSwift,
  SiDart,
  SiNuxtdotjs,
  SiSvelte,
  SiRedux,
  SiMaterialdesign,
  SiFastapi,
  SiDjango,
  SiFlask,
  SiLaravel,
  SiDotnet,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiMariadb,
  SiSqlite,
  SiOracle,
  SiRedis,
  SiAmazondynamodb,
  SiSupabase,
  SiAmazonapigateway,
  SiGooglecloud,
  SiVercel,
  SiNetlify,
  SiHeroku,
  SiDocker,
  SiKubernetes,
  SiGithubactions,
  SiJenkins,
  SiGitlab,
  SiBitbucket,
  SiNpm,
  SiYarn,
  SiPnpm,
  SiWebpack,
  SiBabel,
  SiEslint,
  SiPrettier,
  SiVite,
  SiRollupdotjs,
  SiJest,
  SiMocha,
  SiChai,
  SiCypress,
  SiFigma,
  SiAdobephotoshop,
  SiAdobe,
  SiAdobexd,
  SiSketch,
  SiCanva,
} from "react-icons/si";
import {
  FaLock,
  FaFingerprint,
  FaCloud,
  FaVuejs,
  FaJs,
  FaNodeJs,
  FaNpm,
} from "react-icons/fa";
import { MdStorage } from "react-icons/md";
import { TestimonialsRow } from "../ui/testimonials-columns-1";
const techStack = [
  {
    icon: <SiReact className="h-12 w-12 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiFlutter className="h-12 w-12 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiFirebase className="h-12 w-12 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiTailwindcss className="h-12 w-12 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: <SiExpress className="h-12 w-12 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiNodedotjs className="h-12 w-12 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <FaFingerprint className="h-12 w-12 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <MdStorage className="h-12 w-12 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <FaLock className="h-12 w-12 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <FaCloud className="h-12 w-12 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
  {
    icon: <FaVuejs className="h-12 w-12 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiPrimevue className="h-12 w-12 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiAngular className="h-12 w-12 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiBootstrap className="h-12 w-12 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: <SiShadcnui className="h-12 w-12 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <FaJs className="h-12 w-12 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <FaNodeJs className="h-12 w-12 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <SiNestjs className="h-12 w-12 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <SiNextdotjs className="h-12 w-12 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <FaNpm className="h-12 w-12 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
  {
    icon: <SiTypescript className="h-12 w-12 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiPython className="h-12 w-12 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiPhp className="h-12 w-12 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiGo className="h-12 w-12 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: <SiGit className="h-12 w-12 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiGithub className="h-12 w-12 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiRust className="h-12 w-12 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <SiCsdn className="h-12 w-12 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <SiKotlin className="h-12 w-12 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <SiSwift className="h-12 w-12 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
  {
    icon: <SiDart className="h-12 w-12 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiNuxtdotjs className="h-12 w-12 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiSvelte className="h-12 w-12 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiRedux className="h-12 w-12 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: (
      <SiMaterialdesign className="h-12 w-12 text-gray-800 dark:text-gray-300" />
    ),
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiFastapi className="h-12 w-12 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiDjango className="h-12 w-12 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <SiFlask className="h-12 w-12 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <SiLaravel className="h-12 w-12 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <SiDotnet className="h-12 w-12 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
  {
    icon: <SiMongodb className="h-12 w-12 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiPostgresql className="h-12 w-12 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiMysql className="h-12 w-12 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiMariadb className="h-12 w-12 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: <SiSqlite className="h-12 w-12 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiOracle className="h-12 w-12 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiRedis className="h-12 w-12 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <SiAmazondynamodb className="h-12 w-12 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <SiFirebase className="h-12 w-12 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <SiSupabase className="h-12 w-12 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
  {
    icon: <SiAmazonapigateway className="h-12 w-12 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiGooglecloud className="h-12 w-12 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiVercel className="h-12 w-12 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiNetlify className="h-12 w-12 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: <SiHeroku className="h-12 w-12 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiDocker className="h-12 w-12 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiKubernetes className="h-12 w-12 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <SiGithubactions className="h-12 w-12 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <SiJenkins className="h-12 w-12 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <SiGitlab className="h-12 w-12 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
  {
    icon: <SiBitbucket className="h-12 w-12 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiNpm className="h-12 w-12 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiYarn className="h-12 w-12 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiPnpm className="h-12 w-12 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: <SiWebpack className="h-12 w-12 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiBabel className="h-12 w-12 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiEslint className="h-12 w-12 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <SiPrettier className="h-12 w-12 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <SiVite className="h-12 w-12 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <SiRollupdotjs className="h-12 w-12 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
  {
    icon: <SiJest className="h-12 w-12 text-sky-500" />,
    name: "React Native",
    role: "Cross-Platform",
  },
  {
    icon: <SiMocha className="h-12 w-12 text-blue-400" />,
    name: "Flutter",
    role: "Cross-Platform",
  },
  {
    icon: <SiChai className="h-12 w-12 text-yellow-500" />,
    name: "Firebase",
    role: "Backend & APIs",
  },
  {
    icon: <SiCypress className="h-12 w-12 text-cyan-500" />,
    name: "Tailwind React Native",
    role: "UI Framework",
  },
  {
    icon: <SiFigma className="h-12 w-12 text-gray-800 dark:text-gray-300" />,
    name: "Express.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiAdobephotoshop className="h-12 w-12 text-green-600" />,
    name: "Node.js",
    role: "Backend & APIs",
  },
  {
    icon: <SiAdobe className="h-12 w-12 text-pink-500" />,
    name: "Biometric Login",
    role: "Security",
  },
  {
    icon: <SiAdobexd className="h-12 w-12 text-purple-600" />,
    name: "Encrypted Storage",
    role: "Security",
  },
  {
    icon: <SiSketch className="h-12 w-12 text-red-600" />,
    name: "Secure APIs",
    role: "Security",
  },
  {
    icon: <SiCanva className="h-12 w-12 text-blue-500" />,
    name: "Cloud Sync",
    role: "Backend & APIs",
  },
];

const OurTechStack = ({ className }: { className?: string }) => {
  const firstColumn = techStack.slice(0, techStack.length / 2);
  const secondColumn = techStack.slice(techStack.length / 2, techStack.length);
  return (
    <section className="pb-40 pt-10 px-4 md:px-20 relative bg-white z-10" id="our-tech-stack">
      <div className="flex flex-col gap-y-4 items-start">
        <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight">
          Our Tech stack
        </span>
        <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2 max-w-xl">
          Technologies That:{" "}
          <span className="text-[#82cb15]">
            Drive Speed, Scale, and Innovation
          </span>
        </h4>
        <p className="text-md text-neutral-500 max-w-3xl pb-4">
          Our stack covers everything from cutting-edge frontend frameworks and robust backend systems to cloud platforms and AI-driven tools. With this breadth of expertise, we build solutions that accelerate growth and outperform industry benchmarks.
        </p>
      </div>
      <div className="container z-10 mx-auto">
        <div className="flex flex-col gap-8 mt-10 overflow-hidden">
          {/* First row (scroll left → right) */}
          <TestimonialsRow testimonials={firstColumn} duration={40} />
          {/* Second row (scroll right → left) */}
          <TestimonialsRow testimonials={secondColumn} duration={60} />
        </div>
      </div>
    </section>
  );
};

export default OurTechStack;
