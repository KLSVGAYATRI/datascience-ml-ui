import {
  TestimonialsColumn,
} from "@/components/ui/testimonials-columns-1";
import { cn } from "@/lib/utils";
import { Star } from "lucide-react";
import { ReactNode } from "react";
import { IconTestimonial } from "@/icons/IconTestimonial";

// Highlight component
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
        "bg-green-600/20 p-1 py-0.5 font-bold text-[#82cb15] dark:bg-cyan-600/20 dark:text-cyan-600",
        className
      )}
    >
      {children}
    </span>
  );
};

// RatingStars component (CORRECTED)
export const RatingStars = ({ count = 5 }: { count?: number }) => (
  <div
    className="flex flex-row py-1"
    role="img"
    aria-label={`Rating: ${count} stars`}
  >
    {[...Array(count)].map((_, i) => (
      <Star
        key={i}
        className="h-4 w-4 text-yellow-500"
        fill="currentColor"
        stroke="none"
      />
    ))}
  </div>
);

// TestimonialCard props
export interface TestimonialCardProps {
  name: string;
  role: string;
  img?: string;
  description: React.ReactNode;
  className?: string;
  [key: string]: any;
}

// TestimonialCard component
export const TestimonialCard = ({
  description,
  name,
  img,
  role,
  className,
  ...props
}: TestimonialCardProps) => (
  <div
    className={cn(
      "mb-4 flex w-full cursor-pointer break-inside-avoid flex-col items-center justify-between gap-4 rounded-xl p-4",
      "border border-neutral-200 bg-white",
      className
    )}
    {...props}
  >
    <div className="select-none text-sm font-normal text-neutral-700 dark:text-neutral-400">
      {description}
      <RatingStars />
    </div>

    <div className="flex w-full select-none items-center justify-start gap-5">
      {img && (
        <img
          src={img}
          alt={`${name}'s photo`}
          className="h-10 w-10 rounded-full ring-1 ring-border ring-offset-4"
        />
      )}
      <div>
        <p className="font-medium text-neutral-500">{name}</p>
        <p className="text-xs font-normal text-neutral-400">{role}</p>
      </div>
    </div>
  </div>
);

const testimonials = [
  {
    text: (
      <p>
        Lomaa IT has been instrumental in streamlining{" "}
        <Highlight> our healthcare solutions. </Highlight>
        Their precision and reliability make them a trusted technology partner."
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
        {" "}
        <Highlight>
          {" "}
          Lomaa IT Solutions has been instrumental in enhancing our healthcare
          software platforms.
        </Highlight>{" "}
        Their expertise in health tech and seamless integration with our systems
        ensured greater efficiency and accuracy for our end users.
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
  {
    text: (
      <p>
        Lomaa provided dependable and secure digital services that helped us
        serve our citizens better.{" "}
        <Highlight>
          Their professionalism and commitment to compliance made them a trusted
          partner.”
        </Highlight>{" "}
      </p>
    ),
    image: "https://randomuser.me/api/portraits/men/7.jpg",
    name: "Farhan Siddiqui",
    role: "Marketing Director",
  },
  {
    text: (
      <p>
        Their team seamlessly handled complex enterprise systems with
        flexibility and focus.{" "}
        <Highlight>
          Lomaa’s proactive approach helped us achieve project milestones
          faster.”
        </Highlight>{" "}
      </p>
    ),
    image: "https://randomuser.me/api/portraits/women/8.jpg",
    name: "Sana Sheikh",
    role: "Sales Manager",
  },
  {
    text: (
      <p>
        We were{" "}
        <Highlight>
          impressed with Lomaa’s dedication to mission-driven tech.
        </Highlight>{" "}
        They delivered solutions that empowered our data teams and supported our
        global operations.
      </p>
    ),
    image: "https://randomuser.me/api/portraits/men/9.jpg",
    name: "Hassan Ali",
    role: "E-commerce Manager",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

const SocialTestimonials = () => {
  return (
    <section className="py-24 relative z-10 bg-white">
      <div className="max-w-7xl mx-auto text-center flex flex-col gap-y-4 items-center">
        <span className="text-xs bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight">
          Testimonials
        </span>
        <div className="relative">
          <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2">
            What our Clients say
          </h4>
          <IconTestimonial className="absolute top-0 -left-[2rem] rotate-180" />
        </div>
        <div className="relative">
          <p className="text-md text-neutral-500 max-w-2xl mx-auto pb-4">
            See what our clients have to say about us.
          </p>
          <IconTestimonial className="absolute top-0 -right-[2rem]" />
        </div>
      </div>

      <div className=" flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
        <TestimonialsColumn testimonials={firstColumn} duration={15} />
        <TestimonialsColumn
          testimonials={secondColumn}
          className="hidden md:block"
          duration={19}
        />
        <TestimonialsColumn
          testimonials={thirdColumn}
          className="hidden lg:block"
          duration={17}
        />
      </div>
    </section>
  );
};

export default SocialTestimonials;
