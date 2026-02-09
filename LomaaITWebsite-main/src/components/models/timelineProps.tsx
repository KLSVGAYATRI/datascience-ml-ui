import { ReactNode } from "react";
import Image from "next/image"
export interface ITimelineData {
    title: string,
    content: ReactNode
}

export const TimelineData: ITimelineData[] = [
  {
    title: "01",
    content: (
      <div className="flex flex-col gap-y-4">
        <div className="flex gap-x-4">
          <div className="flex flex-col gap-y-4 w-1/2">
            <h1 className="text-2xl font-bold">Strategy</h1>
            <h1 className="text-md">
              We define and clear our own competition and Discover new ways
              which will give us a vast auctioned audience.
            </h1>
          </div>
          <div className="w-1/2">
            <Image
              src="/strategy.png"
              alt="startup template"
              width={500}
              height={500}
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "02",
    content: (
      <div className="flex gap-x-4">
        <div className="flex flex-col gap-y-4 w-1/2">
          <h1 className="text-2xl font-bold">Design</h1>
          <h1 className="text-md">
            We design and create each and every service and module in such a way
            it will be a brand of its own kind. We make these brands a
            masterpiece which is built just for you.
          </h1>
        </div>
        <div className="w-1/2">
          <Image
            src="/design.png"
            alt="startup template"
            width={500}
            height={500}
            className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
          />
        </div>
      </div>
    ),
  },
  {
    title: "03",
    content: (
      <div className="flex gap-x-4">
        <div className="flex flex-col gap-y-4 w-1/2">
          <h1 className="text-2xl font-bold">Develop</h1>
          <h1 className="text-md">
            We add colours to your ideas and be with you in building your world.
            We will make you engage in each, and every step of the project live
            for better performance.
          </h1>
        </div>
        <div className="w-1/2">
          <Image
            src="/develop.png"
            alt="startup template"
            width={500}
            height={500}
            className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
          />
        </div>
      </div>
    ),
  },
  {
    title: "04",
    content: (
      <div className="flex gap-x-4">
        <div className="flex flex-col gap-y-4 w-1/2">
          <h1 className="text-2xl font-bold">Support</h1>
          <h1 className="text-md">
            This is where you go and build in the globe. We develop, design,
            marketing and maintenance. We'll be in your world while designing
            and developing your world.
          </h1>
        </div>
        <div className="w-1/2">
          <Image
            src="/support1.png"
            alt="startup template"
            width={500}
            height={500}
            className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
          />
        </div>
      </div>
    ),
  },
];