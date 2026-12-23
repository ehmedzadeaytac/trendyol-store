export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  icon: string;
  description: string;
}

export const categories = ["Laptops", "Phones", "Audio", "Accessories"];

export const products: Product[] = [
  {
    id: 1,
    name: "MacBook Pro 14",
    category: "Laptops",
    price: 1999,
    oldPrice: 2199,
    icon: "💻",
    description:
      "Powerful and portable laptop built for professionals, with a bright display and long battery life.",
  },
  {
    id: 2,
    name: "Lenovo ThinkPad X1",
    category: "Laptops",
    price: 1499,
    icon: "💻",
    description:
      "Light business laptop with a great keyboard and reliable performance for everyday work.",
  },
  {
    id: 3,
    name: "iPhone 15 Pro",
    category: "Phones",
    price: 1099,
    oldPrice: 1199,
    icon: "📱",
    description:
      "Premium smartphone with a fast chip, excellent cameras and a titanium design.",
  },
  {
    id: 4,
    name: "Samsung Galaxy S24",
    category: "Phones",
    price: 899,
    icon: "📱",
    description:
      "Modern Android smartphone with a beautiful screen and smart AI features.",
  },
  {
    id: 5,
    name: "AirPods Pro 2",
    category: "Audio",
    price: 249,
    oldPrice: 279,
    icon: "🎧",
    description:
      "Wireless earbuds with active noise cancellation and clear sound.",
  },
  {
    id: 6,
    name: "JBL Flip 6",
    category: "Audio",
    price: 129,
    icon: "🔊",
    description:
      "Portable waterproof speaker with powerful bass, perfect for outdoor use.",
  },
  {
    id: 7,
    name: "Apple Watch Series 9",
    category: "Accessories",
    price: 399,
    icon: "⌚",
    description:
      "Smart watch that tracks your activity, health and notifications during the day.",
  },
  {
    id: 8,
    name: "Logitech MX Master 3S",
    category: "Accessories",
    price: 99,
    oldPrice: 119,
    icon: "🖱️",
    description:
      "Comfortable wireless mouse with precise tracking and quiet clicks.",
  },
];

export function getProductById(id: string) {
  return products.find((product) => String(product.id) === id);
}

export function getDiscountPercent(product: Product) {
  if (!product.oldPrice) {
    return 0;
  }

  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
}
