import React from "react";
import WorldMapDemo from "@/components/views/map";

const branches = [
  {
    name: "INDIA",
    address: "B-25, Sector 58, Noida- 201301, Delhi - NCR, India",
    image:
      "https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/hq-india.svg ",
  },
  {
    name: "USA",
    address: "79, Madison Ave, Manhattan, NY 10001, USA",
    image:
      "https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/hq-usa.svg",
  },
  {
    name: "Australia",
    address: "Appinventiv Australia, East Brisbane, QLD 4169, Australia",
    image:
      "https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/hq-aus-new.svg",
  },
  {
    name: "UK",
    address: "3rd Floor, 86-90 Paul Street EC2A 4NE, London, UK",
    image:
      "https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/hq-uk.svg",
  },
  {
    name: "Irland",
    address:
      "Tiger Al Yarmook Building, 13th floor B-block, Al Nahda St - Sharjah",
    image: "iraland.png",
  },
  {
    name: "Bulgria",
    address:
      "Suite 3810, Bankers Hall West, 888 - 3rd Street SW, Calgary Alberta",
    image: " bulgaria.png",
  },
  {
    name: "Romania",
    address: "Ludwigstraße 8, 80539 München, Germany",
    image: "romania.png",
  },
];

export default function OurBranches() {
  return (
    <div className="bg-white text-black px-4 py-12">
      {/* Logo and Header Text */}
      <div className="text-center mb-12 flex flex-col md:flex-row justify-center items-center gap-170">
        <img src="/lomaa.svg" alt="Lomaa" className="w-36" />
        <div className="inline-block bg-black px-4 py-1 text-sm rounded text-white">
          Expanding Our Presence Across Cities to Serve You Better
        </div>
      </div>

      {/* Branch Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 text-center max-w-7xl mx-auto">
        {branches.map((branch, index) => (
          <div key={index} className="space-y-2">
            <div className="bg-white p-2 rounded h-16 flex justify-center items-center">
              <img
                src={branch.image}
                alt={branch.name}
                className="h-12 w-auto object-contain filter invert"
              />
            </div>
            <h4 className="font-semibold border-t border-gray-300 pt-2 uppercase text-sm">
              {branch.name}
            </h4>
            <p className="text-xs leading-relaxed text-gray-600">
              {branch.address}
            </p>
          </div>
        ))}
      </div>

      <WorldMapDemo />
    </div>
  );
}
