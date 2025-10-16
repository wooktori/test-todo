import React from "react";

interface IProps {
  text: string;
  className: string;
  onClick?: () => void;
  disabled?: boolean;
}

// 버튼 컴포넌트
export default function Button({ text, className, onClick, disabled }: IProps) {
  return (
    <button
      onClick={onClick}
      className={`w-40 border-black border-2 rounded-full p-2 border-r-4 border-b-4 hover:cursor-pointer transition ${className}`}
      disabled={disabled}
    >
      {text}
    </button>
  );
}
