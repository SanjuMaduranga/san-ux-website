import { Link } from "react-router-dom";

const PrimaryButton = ({
  children,
  to,
  onClick,
  type = "button",
  className = "",
}) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-heading font-semibold " +
    "bg-gradient-to-r from-blue-600 to-purple-600 text-white " +
    "shadow-lg hover:shadow-2xl " +
    "hover:from-blue-500 hover:to-purple-500 " +
    "transition-all duration-300 transform hover:-translate-y-0.5 " +
    "focus:outline-none focus:ring-2 focus:ring-blue-500/50";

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

export default PrimaryButton;