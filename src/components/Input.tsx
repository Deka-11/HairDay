import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  icon,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && <label className="block text-base font-bold text-gray-200 mb-2">{label}</label>}
      <div className="relative">
        {icon && <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-yellow">{icon}</div>}
        <input
          className={`h-12 w-full px-4 ${icon ? 'pl-10' : ''} border border-gray-600 rounded-xl bg-gray-700 text-sm text-gray-100 placeholder-gray-300 focus:outline-none focus:border-yellow transition-colors ${
            error ? 'border-red-500' : ''
          } ${className}`}
          {...props}
        />
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};
