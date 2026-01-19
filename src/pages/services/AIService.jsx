import CTA from "../../components/CTA";
import {
  FaRobot,
  FaBrain,
  FaChartLine,
} from "react-icons/fa";
import { motion } from "framer-motion";

/* Animation */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const AIServices = () => {
  return (
    <div className="w-full text-white font-body bg-darkbg">

      {/* ===== Hero Section ===== */}
      <section className="relative h-[70vh] flex items-center justify-center text-center overflow-hidden">
        <img
          src="/assets/ai-hero.png"
          alt="AI Services"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-darkbg/70" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 px-6 md:px-12 max-w-4xl"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-white bg-clip-text text-transparent">
            AI Solutions
          </h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Intelligent AI-powered solutions designed to automate, optimize,
            and scale your business for the future.
          </p>
        </motion.div>
      </section>

      {/* ===== Features Section ===== */}
      <section className="pt-24 pb-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <Feature
            index={1}
            icon={<FaRobot />}
            title="AI Automation"
            description="Automate repetitive workflows using intelligent AI systems that improve efficiency and reduce operational costs."
          />

          <Feature
            index={2}
            icon={<FaBrain />}
            title="Machine Learning Models"
            description="Custom-trained ML models for predictions, recommendations, and intelligent decision-making."
          />

          <Feature
            index={3}
            icon={<FaChartLine />}
            title="Data Intelligence"
            description="Transform raw data into actionable insights using AI-driven analytics and visual intelligence."
          />

        </div>
      </section>

      {/* ===== CTA ===== */}
      <CTA
        title="Unlock the Power of AI"
        description="Let San UX integrate intelligent AI solutions that drive innovation and growth."
        buttonText="Start AI Project"
        buttonLink="/contact"
      />
    </div>
  );
};

/* ===== Feature Card ===== */
const Feature = ({ icon, title, description, index }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    custom={index}
    className="gradient-border h-full"
  >
    <div
      className="
        h-full min-h-[240px]
        bg-darkbg/90 backdrop-blur-md
        rounded-2xl p-8
        text-center shadow-xl
        flex flex-col items-center
        hover:-translate-y-2
        transition-all duration-300
      "
    >
      <div className="text-4xl text-blue-500 mb-5 flex justify-center">
        {icon}
      </div>

      <h3 className="font-heading text-xl font-semibold mb-3">
        {title}
      </h3>

      <p className="text-gray-400 text-sm leading-relaxed flex-grow">
        {description}
      </p>
    </div>
  </motion.div>
);

export default AIServices;