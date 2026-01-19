import { Link } from "react-router-dom";

const SecondaryButton = ({
  children,
  to,
  onClick,
  type = "button",
  className = "",
}) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-heading font-semibold " +
    "border border-gray-500/40 text-gray-300 " +
    "backdrop-blur-md bg-darkbg/60 " +
    "hover:text-white hover:border-gray-300/70 " +
    "hover:bg-gray-800/40 " +
    "transition-all duration-300 transform hover:-translate-y-0.5 " +
    "focus:outline-none focus:ring-2 focus:ring-gray-500/40";

  if (to) {
    return (
      <Link to={to} className={`${baseStyles} ${className}`}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`${baseStyles} ${className}`}>
      {children}
    </button>
  );
};

export default SecondaryButton;