"use client";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary";
}

export default function Button({
  children,
  onClick,
  disabled = false,
  variant = "primary",
}: ButtonProps) {
  if (variant === "secondary") {
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className="w-full h-[50px] rounded-button font-inter font-medium text-[17px] tracking-[-0.01em]
          bg-fz-gray text-fz-black
          disabled:opacity-40 transition-opacity active:opacity-80"
      >
        {children}
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full h-[50px] rounded-button font-inter font-medium text-[17px] tracking-[-0.01em]
        bg-fz-black text-fz-white border-[2.5px] border-fz-purple
        disabled:opacity-40 transition-opacity active:opacity-90"
    >
      {children}
    </button>
  );
}
