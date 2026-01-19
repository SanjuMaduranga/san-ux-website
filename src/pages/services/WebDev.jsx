import CTA from "../../components/CTA";
import { FaCode, FaServer, FaMobileAlt } from "react-icons/fa";
import { motion } from "framer-motion";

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

const WebDev = () => {
  return (
    <div className="w-full text-white font-body bg-darkbg">
      
      <section className="relative h-[70vh] flex items-center justify-center text-center overflow-hidden">

        <img
          src="/assets/web-dev-hero.png"
          alt="Web Development"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-darkbg/70"></div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 px-6 md:px-12 max-w-4xl"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-white bg-clip-text text-transparent">
            Web Development
          </h1>
          <p className="text-gray-300 text-lg md:text-xl">
            High-performance, scalable, and secure web solutions built with cutting-edge technologies
            to elevate your digital presence.
          </p>
        </motion.div>
      </section>

      {/* ===== Features Section ===== */}
      <section className="pt-24 pb-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <Feature
            index={1}
            icon={<FaCode />}
            title="Frontend Development"
            description="Modern, interactive user interfaces built with React, Tailwind CSS, and performance-first design principles."
          />

          <Feature
            index={2}
            icon={<FaServer />}
            title="Backend & APIs"
            description="Robust backend architectures with secure APIs, database integration, and scalable server-side solutions."
          />

          <Feature
            index={3}
            icon={<FaMobileAlt />}
            title="Responsive Design"
            description="Pixel-perfect layouts optimized for desktops, tablets, and mobile devices to ensure seamless user experiences."
          />

        </div>
      </section>

      {/* ===== CTA ===== */}
      <CTA
        title="Build a Powerful Web Presence"
        description="Let San UX craft a modern, scalable website tailored to your business goals."
        buttonText="Start Your Project"
        buttonLink="/contact"
      />
    </div>
  );
};

const Feature = ({ icon, title, description, index }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    custom={index}
    className="gradient-border"
  >
    <div className="bg-darkbg/90 backdrop-blur-md rounded-2xl p-8 text-center shadow-xl hover:-translate-y-2 transition-all duration-300">

      <div className="text-4xl text-blue-500 mb-5 flex justify-center">
        {icon}
      </div>

      <h3 className="font-heading text-xl font-semibold mb-3">
        {title}
      </h3>

      <p className="text-gray-400 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  </motion.div>
);

export default WebDev;