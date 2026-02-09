import React from "react";
import { AnimatedButton } from "../Button/AnimatedButton";
import { IconArrow } from "@/icons/IconArrow";
import { bookCall } from "@/lib/utils";

const LetsBuild = () => {
  return (
    <div className="w-full py-40 flex justify-center items-center bg-white relative z-10">
      <div className="relative w-[90%] max-w-6xl px-10 py-16 rounded-[3rem] bg-[#132301] ring-1 ring-white/20 border">
        <IconArrow />
        {/* Content */}
        <div className="flex flex-col lg:flex-row justify-between items-center">
          <div className="text-white text-[3rem] font-extrabold text-center lg:text-left mb-0 lg:mb-0 ml-10">
            <p>HAVE A GREAT IDEA?</p>
            <p>LET'S DISCUSS IT!</p>
            {/* <Highlighter action="highlight" color="#82cb15">
              <span className="text-white">LET'S DISCUSS IT!</span>
            </Highlighter> */}
          </div>
          <AnimatedButton
            text="Book a call"
            onClick={() => {
              bookCall();
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default LetsBuild;
