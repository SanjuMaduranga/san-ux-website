import CTA from "../../components/CTA";
import {
  FaPalette,
  FaPenNib,
  FaBullhorn,
} from "react-icons/fa";
import { motion } from "framer-motion";

/* Scroll Animation */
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

const GraphicDesign = () => {
  return (
    <div className="w-full text-white font-body bg-darkbg">

      {/* ===== Hero Section ===== */}
      <section className="relative h-[70vh] flex items-center justify-center text-center overflow-hidden">
        <img
          src="/assets/graphic-design-hero.png"
          alt="Graphic Design"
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
            Graphic Design
          </h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Visually compelling designs that communicate your brand story
            and leave a powerful, lasting impression.
          </p>
        </motion.div>
      </section>

      {/* ===== Features Section ===== */}
      <section className="pt-24 pb-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <Feature
            index={1}
            icon={<FaPalette />}
            title="Brand Identity"
            description="Unique logos, color systems, and visual identities that define and elevate your brand presence."
          />

          <Feature
            index={2}
            icon={<FaPenNib />}
            title="Creative Design"
            description="Eye-catching designs for digital and print media that capture attention and communicate clearly."
          />

          <Feature
            index={3}
            icon={<FaBullhorn />}
            title="Marketing Assets"
            description="High-impact visuals for ads, social media, and campaigns that boost engagement and conversions."
          />

        </div>
      </section>

      {/* ===== CTA ===== */}
      <CTA
        title="Make Your Brand Visually Unforgettable"
        description="Let San UX design powerful visuals that elevate your brand and connect with your audience."
        buttonText="Start Designing"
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
    <div className="bg-darkbg/90 backdrop-blur-md rounded-2xl p-8 text-center shadow-xl h-full flex flex-col justify-center hover:-translate-y-2 transition-all duration-300">
      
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

export default GraphicDesign;