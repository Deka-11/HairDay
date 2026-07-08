import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const baseStyles = 'font-black rounded-xl transition-colors duration-200 uppercase tracking-wide';

  const variantStyles = {
    primary: 'bg-yellow text-gray-900 hover:bg-yellow-light disabled:bg-yellow-dark disabled:text-gray-900/80 disabled:opacity-85',
    secondary: 'bg-gray-700 text-white hover:bg-gray-800 disabled:bg-gray-500 disabled:text-gray-400',
  };

  const sizeStyles = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'h-14 px-6 text-base leading-5 w-full',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
