export type ProductCategory = "toran" | "latkan";

export type WholesaleProduct = {
  id: string;
  category: ProductCategory;
  name: string;
  size: string;
  description: string;
  alt: string;
  // Add more photo paths to this list for a multi-photo product gallery.
  images: string[];
};

/*
  ADDING A PRODUCT:
  1. Put the original photo in public/images/products/.
  2. Copy one product object below and change id, category, name, size,
     description, alt and images.
  3. Keep ids unique. Product codes/file names are internal only and are
     never displayed to customers.

  Example to copy:
  {
    id: "toran-12-feet-design-2",
    category: "toran",
    name: "Artificial Flower Toran",
    size: "12 Feet",
    description: "Traditional artificial flower toran for wholesale supply.",
    alt: "Traditional artificial flower toran, 12 feet, by Vinita Enterprises",
    images: ["/images/products/T12F-design-2.jpg", "/images/products/T12F-design-2-detail.jpg"],
  },
*/

export const toranProducts: WholesaleProduct[] = [
  {
    id: "toran-3-feet", category: "toran", name: "Artificial Flower Toran", size: "3 Feet",
    description: "A traditional Indian decorative toran manufactured for wholesale supply, entrance styling and festive decoration businesses.",
    alt: "Traditional artificial flower toran, 3 feet, by Vinita Enterprises", images: ["/images/products/T3F.jpg"],
  },
  {
    id: "toran-4-feet", category: "toran", name: "Artificial Flower Toran", size: "4 Feet",
    description: "A traditional decorative artificial flower toran for wholesale traders, distributors and bulk decoration product suppliers.",
    alt: "Traditional artificial flower toran, 4 feet, by Vinita Enterprises", images: ["/images/products/T4F.jpg"],
  },
  {
    id: "toran-6-feet", category: "toran", name: "Artificial Flower Toran", size: "6 Feet",
    description: "A longer traditional artificial flower toran manufactured for bulk buyers and wholesale festive-decoration supply.",
    alt: "Traditional artificial flower toran, 6 feet, by Vinita Enterprises", images: ["/images/products/T6F.jpg"],
  },
  {
    id: "toran-8-feet", category: "toran", name: "Artificial Flower Toran", size: "8 Feet",
    description: "An extended-size traditional artificial flower toran for wholesale decoration businesses and large bulk requirements.",
    alt: "Traditional artificial flower toran, 8 feet, by Vinita Enterprises", images: ["/images/products/T8F.jpg"],
  },
  {
    id: "toran-10-feet", category: "toran", name: "Artificial Flower Toran", size: "10 Feet",
    description: "A 10-feet traditional artificial flower toran manufactured for wholesale traders, distributors and bulk decoration suppliers.",
    alt: "Traditional artificial flower toran, 10 feet, by Vinita Enterprises", images: ["/images/products/T10F.jpg"],
  },
];

export const latkanProducts: WholesaleProduct[] = [
  {
    id: "latkan-3-feet", category: "latkan", name: "Artificial Flower Latkan", size: "3 Feet",
    description: "A traditional decorative artificial flower latkan manufactured for wholesale buyers and bulk decoration product suppliers.",
    alt: "Traditional artificial flower latkan, 3 feet, by Vinita Enterprises", images: ["/images/products/L3F.jpg"],
  },
  {
    id: "latkan-5-feet", category: "latkan", name: "Artificial Flower Latkan", size: "5 Feet",
    description: "A decorative 5-feet artificial flower latkan for wholesale traders, distributors and established decoration businesses.",
    alt: "Traditional artificial flower latkan, 5 feet, by Vinita Enterprises", images: ["/images/products/L5F.jpg"],
  },
];

export const allProducts = [...toranProducts, ...latkanProducts];
