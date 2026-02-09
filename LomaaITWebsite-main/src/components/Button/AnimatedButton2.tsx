import { Button } from "../ui/button";
import { IconTopRight } from "../Icons/IconTopRight";
import { cn } from "@/lib/utils";

interface AnimatedButtonProps {
  className?: string;
  onClick?: () => void;
}

export const AnimatedButton2 = ({
  className,
  onClick,
}: AnimatedButtonProps) => {
  return (
    <div className="bg-gray-100 rounded-full relative h-[1.5rem] w-[1.5rem] overflow-hidden">
      <div
        className={cn(
          "w-4 h-4 absolute transition-transform duration-300 ease-out",
          "left-[calc(50%-7px)] top-[calc(50%-7px)]",
          "group-hover:rotate-45"
        )}
      >
        <IconTopRight />
      </div>
    </div>
  );
};
