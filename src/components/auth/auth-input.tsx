import React, { forwardRef } from "react";
import Image from "next/image";

export interface AuthInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  leftIconSrc?: string;
  rightIconSrc?: string;
  onRightIconClick?: () => void;
}

export const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
  (
    { label, error, leftIconSrc, rightIconSrc, onRightIconClick, className = "", ...props },
    ref
  ) => {
    return (
      <div className="flex flex-col gap-[8px] items-start w-full">
        {/* Label */}
        <label className="font-inter font-medium text-[16px] leading-[22px] opacity-80 text-[#303030]">
          {label}
        </label>
        
        {/* Input Wrapper */}
        <div className="relative w-full h-[40px]">
          {leftIconSrc && (
            <div className="absolute left-[16px] top-1/2 -translate-y-1/2 flex items-center justify-center">
              <div className="relative size-[24px]">
                <Image src={leftIconSrc} alt="icon" fill className="object-contain" />
              </div>
            </div>
          )}
          
          <input
            ref={ref}
            className={`
              w-full h-full bg-white border border-[#e4e4e4] rounded-[8px] 
              px-[16px] py-[12px] font-inter text-[14px] leading-[20px] 
              text-[#303030] placeholder:text-[#b3b3b3] 
              focus:outline-none focus:border-[#568acc] focus:ring-1 focus:ring-[#568acc]
              disabled:opacity-70 disabled:cursor-not-allowed
              ${leftIconSrc ? "pl-[48px]" : ""}
              ${rightIconSrc ? "pr-[44px]" : ""}
              ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}
              ${className}
            `}
            {...props}
          />
          
          {rightIconSrc && (
            <button
              type="button"
              tabIndex={-1}
              onClick={onRightIconClick}
              disabled={props.disabled}
              className={`absolute right-[16px] top-1/2 -translate-y-1/2 flex items-center justify-center ${onRightIconClick ? "cursor-pointer" : ""}`}
            >
              <div className="relative size-[20px]">
                <Image src={rightIconSrc} alt="icon" fill className="object-contain" />
              </div>
            </button>
          )}
        </div>
        
        {/* Error Message */}
        {error && (
          <p className="font-inter text-sm text-red-500 mt-1">{error}</p>
        )}
      </div>
    );
  }
);

AuthInput.displayName = "AuthInput";
