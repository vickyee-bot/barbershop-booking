import React from "react";

const Card = ({
  children,
  className = "",
  padding = "p-6",
  shadow = "shadow-sm",
  border = "border border-gray-200",
  hover = false,
  ...props
}) => {
  const classes = `bg-white rounded-lg ${padding} ${shadow} ${border} ${
    hover ? "hover:shadow-md transition-shadow duration-200" : ""
  } ${className}`;

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = "" }) => (
  <div className={`mb-4 ${className}`}>{children}</div>
);

export const CardTitle = ({ children, className = "" }) => (
  <h3 className={`text-lg font-semibold text-gray-900 ${className}`}>
    {children}
  </h3>
);

export const CardContent = ({ children, className = "" }) => (
  <div className={className}>{children}</div>
);

export const CardFooter = ({ children, className = "" }) => (
  <div className={`mt-4 pt-4 border-t border-gray-200 ${className}`}>
    {children}
  </div>
);

export default Card;
