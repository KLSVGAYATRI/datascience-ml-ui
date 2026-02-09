import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const bookCall = () => {
  window.open("https://app.reclaim.ai/m/vignesh-d", "_self");
};
