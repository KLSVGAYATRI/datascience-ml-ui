"use client";

// const countryCoords = {
//   INDIA: { lat: 20.5937, lng: 78.9629, label: "India" },
//   USA: { lat: 37.0902, lng: -95.7129, label: "USA" },
//   AUSTRALIA: { lat: -25.2744, lng: 133.7751, label: "Australia" },
//   UK: { lat: 55.3781, lng: -3.436, label: "UK" },
//   IRELAND: { lat: 53.4129, lng: -8.2439, label: "Ireland" },
//   BULGARIA: { lat: 42.7339, lng: 25.4858, label: "Bulgaria" },
//   ROMANIA: { lat: 45.9432, lng: 24.9668, label: "Romania" },
// };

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

// const travelDots = [
//   {
//     start: countryCoords.INDIA,
//     end: countryCoords.USA,
//   },
//   {
//     start: countryCoords.INDIA,
//     end: countryCoords.AUSTRALIA,
//   },
//   {
//     start: countryCoords.INDIA,
//     end: countryCoords.UK,
//   },
//   {
//     start: countryCoords.INDIA,
//     end: countryCoords.IRELAND,
//   },
//   {
//     start: countryCoords.INDIA,
//     end: countryCoords.BULGARIA,
//   },
//   {
//     start: countryCoords.INDIA,
//     end: countryCoords.ROMANIA,
//   },
// ];

function WorldMapDemo() {
  return (
    <div className="py-10 sm:py-12 sm:px-6 lg:py-20 lg:px-1 dark:bg-black w-full" id="branches">
      <div className="p-6 bg-[#132301] mx-auto rounded-[3rem] text-center">
        <span className="text-xs bg-[#f3f4f699] bg-gray-100 rounded px-[6px] py-1 inline-block tracking-tight mb-4">
          Expanding Our Presence Across Cities to Serve You Better
        </span>
        <p className="font-semibold text-2xl md:text-4xl dark:text-black text-white tracking-tighter">
          Remote{" "}
          <span className="text-[#82cb15]">
            Connectivity
          </span>
        </p>
        <p className="text-md text-gray-300 max-w-2xl mx-auto py-4">
          Break free from traditional boundaries. Work from anywhere, at the
          comfort of your own studio apartment. Perfect for Nomads and
          Travellers.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 text-center max-w-7xl mx-auto py-20">
          {branches.map((branch, index) => (
            <div key={index} className="space-y-2">
              <div className="invert brightness-0 rounded h-16 flex justify-center items-center">
                <img
                  src={branch.image}
                  alt={branch.name}
                  className="h-12 w-auto object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h4 className="font-semibold border-t text-white border-gray-300 pt-2 uppercase text-sm">
                {branch.name}
              </h4>
            </div>
          ))}
        </div>
      </div>

      {/* 🔽 Animated Country Path Map */}
      {/* <WorldMap dots={travelDots} lineColor="#82cb15" /> */}
    </div>
  );
}

export default WorldMapDemo;