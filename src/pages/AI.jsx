import { motion } from "framer-motion";
import AIServiceCard from "../components/AIServiceCard";
import aiServices from "../data/aiServices";

const AI = () => {
  return (
    <main className="pt-32 pb-24 bg-darkbg min-h-screen overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">

        {/* Animated Hero Background Elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          {/* Gradient Orbs */}
          <div className="absolute top-24 left-1/4 w-72 h-72 bg-blue-600/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-40 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-2000" />

          {/* Floating AI Nodes */}
          {[...Array(8)].map((_, i) => (
            <span
              key={i}
              className={`absolute w-2 h-2 bg-blue-400/80 rounded-full animate-float`}
              style={{
                top: `${Math.random() * 80}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.8}s`,
              }}
            />
          ))}
        </div>

        {/* ===== Hero Section ===== */}
        <section className="text-center max-w-3xl mx-auto mb-20 relative">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-heading text-white mb-6"
          >
            AI-Powered{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Digital Solutions
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-400 font-body text-lg leading-relaxed"
          >
            Explore intelligent tools designed to automate workflows, generate
            content, and deliver smarter digital experiences powered by AI.
          </motion.p>
        </section>

        {/* AI Services Grid */}
        <section>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {aiServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <AIServiceCard
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  comingSoon={service.comingSoon}
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-24 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-heading text-white mb-4"
          >
            Build Custom AI Solutions
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-400 font-body mb-8 max-w-2xl mx-auto"
          >
            Need a tailored AI system for your business? We design and develop
            custom AI-powered applications that solve real-world problems.
          </motion.p>

          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="
              inline-block px-8 py-4 rounded-2xl font-semibold
              bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200
              text-darkbg shadow-xl
            "
          >
            Start an AI Project
          </motion.a>
        </section>

      </div>
    </main>
  );
};

export default AI;