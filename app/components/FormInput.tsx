import React from 'react';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label: string;
  multiline?: boolean;
  rows?: number;
}

export function FormInput({ label, multiline = false, rows = 4, className = '', ...props }: FormInputProps) {
  const inputStyles = "w-full px-4 py-3 border border-[#DDE3EC] focus:outline-none focus:border-[#1A5CB8] transition-colors bg-white";

  return (
    <div className={className}>
      <label className="block mb-2 text-[13px] text-[#555555]" style={{ fontWeight: 400 }}>
        {label}
      </label>
      {multiline ? (
        <textarea
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          className={inputStyles}
          rows={rows}
        />
      ) : (
        <input
          {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
          className={inputStyles}
        />
      )}
    </div>
  );
}
