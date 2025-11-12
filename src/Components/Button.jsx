import React from "react";
import { FaSearch } from "react-icons/fa";

const Button = ({
  onClick, 
  type = "button",
  className = "",
  iconClass = "h-7 text-white",
  children,
}) => {
  
  const handleClick = (e) => {
    if (typeof onClick === "function") {
      onClick(e);
    } else {
      console.warn("⚠️ Expected onClick to be a function, but got:", typeof onClick);
    }
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      className={`cursor-pointer ${className}`}
    >
      {children ? children : <FaSearch className={iconClass} />}
    </button>
  );
};

export default Button;
