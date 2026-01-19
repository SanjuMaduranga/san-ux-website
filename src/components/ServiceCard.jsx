const ServiceCard = ({
  title,
  description,
  icon,
  variant = "gradient", // "gradient" | "silver"
}) => {
  return (
    <div
      className={`
        relative overflow-hidden rounded-2xl p-6
        bg-darkbg/80 backdrop-blur-md
        shadow-xl hover:shadow-2xl
        transition-all duration-300
        hover:-translate-y-2
        group
      `}
    >
      {/* Accent background */}
      <div
        className={`
          absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500
          ${
            variant === "silver"
              ? "bg-gradient-to-br from-gray-200/10 via-gray-400/10 to-gray-200/10"
              : "bg-gradient-to-br from-blue-600/10 to-purple-600/10"
          }
        `}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col gap-4">
        
        {/* Icon */}
        <div
          className={`
            w-14 h-14 flex items-center justify-center rounded-xl text-2xl
            ${
              variant === "silver"
                ? "bg-gradient-to-br from-gray-200 to-gray-400 text-darkbg"
                : "bg-gradient-to-br from-blue-600 to-purple-600 text-white"
            }
          `}
        >
          {icon}
        </div>

        {/* Title */}
        <h3 className="text-xl font-heading text-white">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm font-body text-gray-400 leading-relaxed">
          {description}
        </p>

        {/* Learn more */}
        <span
          className={`
            mt-2 inline-flex items-center gap-2 text-sm font-semibold
            ${
              variant === "silver"
                ? "text-gray-300 group-hover:text-white"
                : "text-blue-400 group-hover:text-blue-300"
            }
            transition-colors duration-300
          `}
        >
          Learn More
          <svg
            className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </span>
      </div>
    </div>
  );
};

export default ServiceCard;