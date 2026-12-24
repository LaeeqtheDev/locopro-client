// Temporary hardcoded property data.
// The live backend (locopro-server.vercel.app) is currently returning 500 errors,
// so property listings are served from here until that's fixed.
// Shape matches what PropertyCard and the Property detail page expect.

const properties = [
  {
    id: "1",
    title: "Modern Family Home in DHA",
    description:
      "A bright, open-plan family home with a private garden, close to schools and parks. Recently renovated kitchen and bathrooms.",
    price: 45000000,
    image: "/homes/garden-house.webp",
    facilities: { bathrooms: 3, parkings: 2, bedrooms: 4 },
    address: "House 12, Street 4",
    city: "Lahore",
    country: "Pakistan",
  },
  {
    id: "2",
    title: "Cozy Apartment near City Center",
    description:
      "A comfortable 2-bedroom apartment with balcony views, ideal for small families or professionals working downtown.",
    price: 18500000,
    image: "/homes/blue-house.webp",
    facilities: { bathrooms: 2, parkings: 1, bedrooms: 2 },
    address: "Block C, Gulberg",
    city: "Lahore",
    country: "Pakistan",
  },
  {
    id: "3",
    title: "Spacious Villa with Pool",
    description:
      "A luxury villa featuring a private pool, landscaped garden, and a dedicated servant quarter. Perfect for large families.",
    price: 95000000,
    image: "/homes/pool-villa.webp",
    facilities: { bathrooms: 5, parkings: 4, bedrooms: 6 },
    address: "Phase 6, DHA",
    city: "Lahore",
    country: "Pakistan",
  },
  {
    id: "4",
    title: "Compact Studio for Professionals",
    description:
      "A well-designed studio apartment close to major business hubs, ideal for young professionals starting out.",
    price: 9500000,
    image: "/homes/bay-windows.webp",
    facilities: { bathrooms: 1, parkings: 1, bedrooms: 1 },
    address: "Main Boulevard",
    city: "Lahore",
    country: "Pakistan",
  },
  {
    id: "5",
    title: "Elegant Townhouse",
    description:
      "A three-story townhouse with a rooftop terrace, walking distance from shopping and dining.",
    price: 32000000,
    image: "/homes/dark-corner.webp",
    facilities: { bathrooms: 3, parkings: 2, bedrooms: 3 },
    address: "Model Town",
    city: "Lahore",
    country: "Pakistan",
  },
  {
    id: "6",
    title: "Budget-Friendly Family House",
    description:
      "An affordable house with all essential amenities, close to public transport and local markets.",
    price: 14000000,
    image: "/homes/terrace-house.webp",
    facilities: { bathrooms: 2, parkings: 1, bedrooms: 3 },
    address: "Samanabad",
    city: "Lahore",
    country: "Pakistan",
  },
  {
    id: "7",
    title: "Executive Apartment with City View",
    description:
      "High-floor apartment with panoramic city views, secure parking, and a shared rooftop lounge.",
    price: 27500000,
    image: "/homes/bay-windows.webp",
    facilities: { bathrooms: 2, parkings: 2, bedrooms: 3 },
    address: "MM Alam Road",
    city: "Lahore",
    country: "Pakistan",
  },
  {
    id: "8",
    title: "Corner House with Extra Land",
    description:
      "A corner-plot house with extra outdoor space, ideal for a home extension or a larger garden.",
    price: 38000000,
    image: "/homes/cantilever.webp",
    facilities: { bathrooms: 3, parkings: 3, bedrooms: 4 },
    address: "Johar Town",
    city: "Lahore",
    country: "Pakistan",
  },
];

export default properties;
