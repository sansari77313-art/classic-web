export type ApplianceIcon = "fridge" | "washer" | "ac" | "tv" | "microwave";

export const services: {
  title: string;
  description: string;
  icon: ApplianceIcon;
  image: string;
  imageAlt: string;
}[] = [
  {
    title: "LED TV repair",
    description: "Diagnosis for picture, sound, power, and connectivity concerns.",
    icon: "tv",
    image: "/images/led-tv-repair.png",
    imageAlt: "Technician inspecting an LED television at home",
  },
  {
    title: "Washing machine repair",
    description: "Support for drainage, spin, vibration, and wash-cycle problems.",
    icon: "washer",
    image: "/images/washing-machine-repair.png",
    imageAlt: "Technician checking a front load washing machine",
  },
  {
    title: "Air conditioner repair",
    description: "Troubleshooting for cooling, airflow, and common AC performance issues.",
    icon: "ac",
    image: "/images/air-conditioner-repair.png",
    imageAlt: "Technician servicing a wall mounted air conditioner",
  },
  {
    title: "Microwave repair",
    description: "Get help with heating, controls, turntables, and other common faults.",
    icon: "microwave",
    image: "/images/microwave-repair.png",
    imageAlt: "Technician inspecting an open microwave oven",
  },
  {
    title: "Refrigerator repair",
    description: "Help with cooling issues, unusual noises, leaks, and everyday fridge faults.",
    icon: "fridge",
    image: "/images/appliance-technician.png",
    imageAlt: "Technician diagnosing a refrigerator at home",
  },
];
