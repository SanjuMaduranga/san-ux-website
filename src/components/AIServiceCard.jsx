import { motion } from "framer-motion";

const AIServiceCard = ({ title, description, icon: Icon, comingSoon }) => {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.03 }}
      className="relative h-full flex items-stretch"
    >
      {/* Glassmorphic card with gradient border */}
      <div className="relative flex-1 rounded-2xl p-6 bg-darkbg/60 backdrop-blur-xl shadow-xl border border-gradient-to-br from-blue-500 via-purple-500 to-pink-500 hover:shadow-2xl transition-all duration-300 overflow-hidden">
        
        {/* Neon glow circles */}
        <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-blue-500/10 blur-3xl animate-blob"></div>
        <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-purple-500/10 blur-3xl animate-blob animation-delay-2000"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col gap-4 flex-1">
          
          {/* Icon */}
          <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-500 text-white shadow-lg hover:shadow-[0_0_20px_rgba(0,0,255,0.5)] transition-shadow duration-300">
            <Icon className="w-7 h-7" />
          </div>

          {/* Title */}
          <h3 className="text-xl font-heading text-white flex items-center gap-2">
            {title}
            {comingSoon && (
              <span className="text-[10px] px-2 py-1 rounded-full bg-blue-600/30 text-blue-400 font-semibold">
                Coming Soon
              </span>
            )}
          </h3>

          {/* Description */}
          <p className="text-gray-300 text-sm flex-1 leading-relaxed">
            {description}
          </p>

          {/* Button */}
          <button
            disabled={comingSoon}
            className={`mt-auto px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300
              ${
                comingSoon
                  ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white hover:scale-105 hover:shadow-[0_0_20px_rgba(255,0,255,0.6)]"
              }`}
          >
            {comingSoon ? "Coming Soon" : "Launch Tool"}
          </button>
        </div>

        {/* Noise overlay for luxury tech feel */}
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] pointer-events-none" />
      </div>
    </motion.div>
  );
};

export default AIServiceCard;