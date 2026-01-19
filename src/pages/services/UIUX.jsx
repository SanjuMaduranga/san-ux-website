import CTA from "../../components/CTA";
import { FaDraftingCompass, FaUsers, FaLayerGroup } from "react-icons/fa";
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

const UIUX = () => {
  return (
    <div className="w-full text-white font-body bg-darkbg">

      {/* ===== Hero Section ===== */}
      <section className="relative h-[70vh] flex items-center justify-center text-center overflow-hidden">

        <img
          src="/assets/uiux-hero.png"
          alt="UI UX Design"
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
            UI / UX Design
          </h1>

          <p className="text-gray-300 text-lg md:text-xl">
            Human-centered digital experiences crafted with precision, creativity,
            and usability at their core.
          </p>
        </motion.div>
      </section>

      {/* ===== Features Section ===== */}
      <section className="pt-24 pb-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <Feature
            index={1}
            icon={<FaDraftingCompass />}
            title="User Research"
            description="Deep user insights through research, personas, and journey mapping to design meaningful experiences."
          />

          <Feature
            index={2}
            icon={<FaUsers />}
            title="UX Strategy"
            description="Data-driven UX strategies focused on usability, accessibility, and conversion optimization."
          />

          <Feature
            index={3}
            icon={<FaLayerGroup />}
            title="UI Design Systems"
            description="Scalable UI systems and components ensuring visual consistency across all platforms."
          />

        </div>
      </section>

      {/* ===== CTA ===== */}
      <CTA
        title="Design Experiences Users Love"
        description="Let San UX create intuitive and visually stunning user experiences for your product."
        buttonText="Start Designing"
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

      <div className="text-4xl text-blue-500 mb-5">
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

export default UIUX;