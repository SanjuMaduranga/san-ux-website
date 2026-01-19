import { FaLaptopCode, FaPaintBrush, FaRobot, FaPalette } from "react-icons/fa";

const services = [
  {
    title: "Web Development",
    description: "Build responsive, fast, and scalable websites for your business.",
    icon: FaLaptopCode, // store the component, not JSX
    variant: "gradient",
  },
  {
    title: "UI/UX Design",
    description: "Create stunning and intuitive interfaces to improve user experience.",
    icon: FaPaintBrush,
    variant: "silver",
  },
  {
    title: "AI Solutions",
    description: "Integrate AI tools to automate and optimize your business processes.",
    icon: FaRobot,
    variant: "gradient",
  },
  {
    title: "Graphic Design",
    description: "Design logos, branding, and visual assets that resonate with your audience.",
    icon: FaPalette,
    variant: "silver",
  },
];

export default services;