export const SHOP = {
  name: "NovaByte Computers",
  shortName: "NovaByte",
  tagline: "Sales. Service. Sorted.",
  promise: "New and refurbished computers, honest repairs, and upgrade advice that fits your budget.",
  phone: "(555) 013-7700",
  phoneHref: "tel:+15550137700",
  whatsapp: "https://wa.me/15550137700",
  email: "hello@novabytecomputers.example",
  emailHref: "mailto:hello@novabytecomputers.example",
  addressLine1: "42 Circuit Lane, Unit 3",
  addressLine2: "Riverside, CA 92501",
  mapNote: "Two minutes from Riverside Central Station — free parking at the rear.",
  hours: [
    { day: "Monday – Friday", time: "9:00am – 6:30pm" },
    { day: "Saturday", time: "10:00am – 4:00pm" },
    { day: "Sunday", time: "Closed" },
  ],
  stats: [
    { value: "12+", label: "Years on Circuit Lane" },
    { value: "4,800+", label: "Repairs completed" },
    { value: "1,400+", label: "PCs & laptops supplied" },
    { value: "4.9/5", label: "Customer rating" },
  ],
  nav: [
    { href: "/", label: "Home" },
    { href: "/products", label: "Shop" },
    { href: "/services", label: "Repairs & Service" },
    { href: "/contact", label: "Visit us" },
  ],
} as const;

export const FULFILLMENT_OPTIONS = ["Pickup", "Local delivery", "Shipping"] as const;
export const DEVICE_TYPES = [
  "Laptop",
  "Desktop",
  "All-in-one",
  "Monitor",
  "Printer",
  "Network / WiFi",
  "Console",
  "Other",
] as const;
export const DROP_OFF_OPTIONS = ["Drop-off", "Home pickup", "On-site visit", "Remote support"] as const;

export const ORDER_STATUSES = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Ready for pickup",
  "Completed",
  "Cancelled",
] as const;

export const REPAIR_STATUSES = ["Received", "Diagnosing", "Awaiting parts", "In progress", "Completed", "Collected"] as const;
