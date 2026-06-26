import React from 'react';

export const Input = React.forwardRef(({ label, error, icon: Icon, className = '', id, autoComplete, ...props }, ref) => {
  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      
      <div className="relative rounded-lg shadow-sm">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Icon className="h-5 w-5" />
          </div>
        )}
        
        <input
          id={id}
          ref={ref}
          autoComplete={autoComplete} // <-- AJOUTE CETTE LIGNE ICI
          className={`block w-full rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0
            ${Icon ? 'pl-10' : 'pl-3'} pr-3 py-2.5
            ${error 
              ? 'border-red-300 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500' 
              : 'border-slate-300 text-slate-900 placeholder-slate-400 focus:ring-brand focus:border-brand'
            } 
            ${className}`}
          {...props}
        />
      </div>

      {error && (
        <p className="text-xs text-red-600 mt-0.5" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';