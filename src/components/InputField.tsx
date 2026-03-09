"use client";

import { useRef, useEffect } from "react";

interface InputFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: "text" | "number" | "email";
  autoFocus?: boolean;
}

export default function InputField({
  value,
  onChange,
  placeholder = "",
  type = "text",
  autoFocus = true,
}: InputFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  return (
    <input
      ref={inputRef}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full text-center font-inter font-bold text-[24px] leading-[29px] text-fz-black
        border-b border-fz-gray-3 pb-2 outline-none bg-transparent
        placeholder:text-fz-gray-3 placeholder:font-medium placeholder:text-[17px]
        focus:border-fz-black transition-colors"
    />
  );
}
