import { Link } from "react-router-dom";
import type { ReactNode } from "react"; // ← important: use "type" import

interface ButtonProps {
  children: ReactNode;
  to?: string;
  variant?: "primary" | "outline";
  className?: string;
  onClick?: () => void;
}

const Button = ({
  children,
  to,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) => {
  const baseStyles =
    "inline-flex items-center justify-center px-6 py-2.5 rounded-full font-medium transition-all duration-200";

  const variants = {
    primary: "bg-orange-500 text-white hover:bg-orange-600",
    outline: "border border-white text-white hover:bg-white hover:text-black",
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
};

export default Button;
