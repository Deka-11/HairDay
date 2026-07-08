import React from 'react';

interface ButtonIconProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  variant?: 'default' | 'danger';
}

export const ButtonIcon: React.FC<ButtonIconProps> = ({
  icon,
  variant = 'default',
  className = '',
  ...props
}) => {
  const variantStyles = {
    default: 'text-yellow/90 hover:text-yellow disabled:text-gray-500',
    danger: 'text-yellow/90 hover:text-yellow disabled:text-gray-500',
  };

  return (
    <button
      className={`p-2 rounded-lg transition-colors duration-200 hover:bg-gray-700/40 disabled:cursor-not-allowed ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {icon}
    </button>
  );
};
