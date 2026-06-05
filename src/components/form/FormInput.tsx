import { FormField, FormItem, FormLabel, FormControl, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { FormBase } from "@/types/common";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

interface FormInputProps extends FormBase {
  type?: string;
  leftIconSrc?: string;
}

export function FormInput({
  control,
  name,
  label,
  placeholder,
  description,
  required,
  disabled,
  className,
  type = "text",
  leftIconSrc,
}: FormInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const currentType = isPassword && showPassword ? "text" : type;

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={`flex flex-col gap-2 items-start w-full ${className || ""}`}>
          {label && (
            <FormLabel className="font-inter font-medium text-base leading-[22px] opacity-80 text-[#303030]">
              {label} {required && <span className="text-red-500">*</span>}
            </FormLabel>
          )}
          <FormControl>
            <div className="relative w-full">
              {leftIconSrc && (
                <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={leftIconSrc} alt="icon" className="w-5 h-5 object-contain opacity-50" />
                </div>
              )}
              <Input
                type={currentType}
                placeholder={placeholder}
                disabled={disabled}
                className={`h-10 ${leftIconSrc ? 'pl-10' : 'px-4'} ${isPassword ? 'pr-10' : ''} py-3 rounded-lg border border-[#e4e4e4] bg-transparent text-sm text-[#303030] placeholder:text-[#b3b3b3] font-inter focus-visible:ring-1 focus-visible:ring-[#568acc] focus-visible:ring-offset-0`}
                {...field}
                value={field.value ?? ""}
              />
              {isPassword && (
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b3b3b3] hover:text-gray-500 transition-colors"
                  disabled={disabled}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              )}
            </div>
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage className="text-red-500 text-sm" />
        </FormItem>
      )}
    />
  );
}
