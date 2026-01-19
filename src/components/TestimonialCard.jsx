import { motion } from "framer-motion";
import { FaTrashAlt } from "react-icons/fa";

const TestimonialCard = ({ data, isAdmin, onDelete }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative group h-full"
    >
      <div
        className="
          relative h-full rounded-2xl p-6
          bg-darkbg/60 backdrop-blur-xl
          border border-white/10
          shadow-xl hover:shadow-2xl
          transition-all duration-300
        "
      >
        {/* Admin Delete Button */}
        {isAdmin && (
          <button
            onClick={() => onDelete(data.id)}
            className="
              absolute top-4 right-4
              p-2 rounded-lg
              bg-red-500/10 text-red-400
              opacity-0 group-hover:opacity-100
              hover:bg-red-500/20
              transition-all duration-300
            "
            title="Delete feedback"
          >
            <FaTrashAlt size={14} />
          </button>
        )}

        {/* Message */}
        <p className="text-gray-300 text-sm leading-relaxed mb-6">
          “{data.message}”
        </p>

        {/* Author */}
        <div className="border-t border-white/10 pt-4">
          <h4 className="text-white font-semibold text-sm">
            {data.name}
          </h4>

          {(data.role || data.company) && (
            <p className="text-gray-400 text-xs mt-1">
              {data.role}
              {data.role && data.company && " · "}
              {data.company}
            </p>
          )}
        </div>

        {/* Subtle Glow */}
        <div className="
          pointer-events-none absolute inset-0
          opacity-0 group-hover:opacity-100
          transition duration-500
        ">
          <div className="absolute -top-24 -left-24 w-40 h-40 bg-blue-500/10 blur-3xl rounded-full" />
          <div className="absolute -bottom-24 -right-24 w-40 h-40 bg-purple-500/10 blur-3xl rounded-full" />
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;