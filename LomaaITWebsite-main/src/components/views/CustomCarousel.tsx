import { Car } from "lucide-react";
import { ITempCarouselItem } from "../models/navbarLinks";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselIndicator,
  CarouselNavigation,
} from "../ui/carousel";

export interface ICustomCarouselProps {
  carouselItems: ITempCarouselItem[
    
  ];
}

const CustomCarousel = (props: ICustomCarouselProps) => {
  return (
    <div className="relative md:px-6 md:pt-[6rem]">
      <Carousel>
        <CarouselContent >
          {props.carouselItems.map((item) => (
            <CarouselItem key={item.id} className="basis-1/3 ">
               <div className="flex p-2 aspect-square items-center justify-center  border-t border-zinc-200 ">
                <img src={item.url} alt={item.desc} className="object-cover w-full h-full" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselNavigation />
      </Carousel>
    </div>
  );
};

export default CustomCarousel;