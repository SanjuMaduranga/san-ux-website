import {
  FaRobot,
  FaBrain,
  FaImage,
  FaFileAlt,
  FaChartBar,
  FaCogs,
} from "react-icons/fa";

const aiServices = [
  {
    id: "ai-chat-assistant",
    title: "AI Chat Assistant",
    description:
      "An intelligent conversational AI that helps customers with instant answers and real-time support.",
    icon: FaRobot,
    comingSoon: false,
  },
  {
    id: "content-generator",
    title: "AI Content Generator",
    description:
      "Generate blogs, captions, and marketing content using AI-powered workflows.",
    icon: FaBrain,
    comingSoon: true,
  },
  {
    id: "image-generator",
    title: "AI Image Generator",
    description:
      "Create stunning, realistic, or artistic images using AI image generation models.",
    icon: FaImage,
    comingSoon: true,
  },
  {
    id: "resume-analyzer",
    title: "AI Resume Analyzer",
    description:
      "Analyze resumes and extract key insights using intelligent AI systems.",
    icon: FaFileAlt,
    comingSoon: true,
  },
  {
    id: "data-insights",
    title: "AI Data Insights",
    description:
      "Transform raw business data into actionable insights with AI analytics.",
    icon: FaChartBar,
    comingSoon: true,
  },
  {
    id: "automation-tools",
    title: "AI Automation Tools",
    description:
      "Automate repetitive workflows using intelligent AI-powered systems.",
    icon: FaCogs,
    comingSoon: true,
  },
];

export default aiServices;