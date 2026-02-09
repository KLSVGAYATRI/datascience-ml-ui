'use client'

import Link from "next/link";
import { ILinks } from "../models/navbarLinks"
import { usePathname } from "next/navigation";
import { NavigationMenuLink } from "@radix-ui/react-navigation-menu";
import { cn } from "@/lib/utils";
import { navigationMenuTriggerStyle } from "../ui/navigation-menu";

interface CustomLinksInterface {
    link: ILinks
}

const CustomLinks =  ({link}: CustomLinksInterface) => {
    const pathname = usePathname();
    const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
    return (
      <NavigationMenuLink
        asChild
        className={cn(
          navigationMenuTriggerStyle(),
          isActive && 'border-b-2 border-[#2563EB]',
          'rounded-none'
        )}
      >
        <Link href={link.href}>{link.title}</Link>
      </NavigationMenuLink>
    );
}

export default CustomLinks;