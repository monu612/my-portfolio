'use client';

import { useState } from 'react';

interface FormFieldProps {
  id: string;
  label: string;
  type?: 'text' | 'email' | 'textarea';
  required?: boolean;
}

export default function FormField({ id, label, type = 'text', required = false }: FormFieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState('');

  const isFloating = isFocused || value.length > 0;

  const baseClasses = "w-full bg-transparent border-b border-white/10 px-0 py-3 text-gray-100 focus:outline-none focus:border-white/30 transition-colors duration-300 resize-none font-medium text-lg";

  return (
    <div className="relative mb-10 w-full mt-4">
      <label
        htmlFor={id}
        className={`absolute left-0 transition-all duration-300 pointer-events-none origin-left ${
          isFloating 
            ? "-top-6 text-sm text-cyan-400 font-semibold tracking-wide" 
            : "top-3 text-lg text-gray-500 font-medium"
        }`}
      >
        {label} {required && <span className="text-cyan-500/70 ml-1">*</span>}
      </label>
      
      {type === 'textarea' ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
          rows={4}
          className={baseClasses}
        />
      ) : (
        <input
          type={type}
          id={id}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
          className={baseClasses}
        />
      )}
      
      <div 
        className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500 ease-out ${
          isFocused ? "w-full opacity-100" : "w-0 opacity-0"
        }`} 
      />
    </div>
  );
}
