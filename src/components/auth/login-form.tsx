"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AuthInput } from "./auth-input";
import { authService } from "@/services/auth.service";

export function LoginForm() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    rememberMe: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    username?: string;
    password?: string;
    general?: string;
  }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    // Clear field error on change
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined, general: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    let hasError = false;
    const newErrors: typeof errors = {};

    if (!formData.username) {
      newErrors.username = "Username is required.";
      hasError = true;
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      await authService.login({
        identifier: formData.username,
        password: formData.password,
      });

      // Handle successful login (e.g., redirect or save token)
      window.location.href = "/dashboard";
    } catch (err: any) {
      setErrors({ general: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white w-full max-w-[666px] rounded-[16px] px-[48px] py-[40px] flex flex-col items-center justify-center shrink-0"
    >
      <div className="w-full flex flex-col items-center justify-center gap-[10px]">
        <h1 className="font-poppins font-semibold text-[36px] leading-[40px] tracking-[-1.08px] text-[#303030] text-center w-full">
          Login
        </h1>
      </div>

      {errors.general && (
        <div className="w-full p-3 mt-4 text-sm text-red-600 bg-red-50 rounded-lg border border-red-200 text-center">
          {errors.general}
        </div>
      )}

      <div className="h-[24px] shrink-0" />

      <div className="w-full flex flex-col gap-[16px]">
        {/* Username */}
        <AuthInput
          label="User name"
          name="username"
          type="text"
          placeholder="Enter your value"
          value={formData.username}
          onChange={handleChange}
          leftIconSrc="/assets/user-icon.svg"
          error={errors.username}
          disabled={loading}
        />

        {/* Password */}
        <AuthInput
          label="Password"
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your value"
          value={formData.password}
          onChange={handleChange}
          leftIconSrc="/assets/lock-icon.svg"
          rightIconSrc="/assets/eye-icon.svg"
          onRightIconClick={() => setShowPassword(!showPassword)}
          error={errors.password}
          disabled={loading}
        />
      </div>

      <div className="h-[32px] shrink-0" />

      {/* Remember me & Forget password */}
      <div className="w-full flex items-start justify-between">
        <label className="flex items-center gap-[8px] cursor-pointer">
          <input
            type="checkbox"
            name="rememberMe"
            checked={formData.rememberMe}
            onChange={handleChange}
            className="w-[16px] h-[16px] border border-[#c9c9c9] rounded-[2px] cursor-pointer appearance-none checked:bg-[#568acc] checked:border-[#568acc] flex items-center justify-center relative
            before:content-[''] before:absolute before:w-[4px] before:h-[8px] before:border-r-2 before:border-b-2 before:border-white before:rotate-45 before:mb-[2px] before:opacity-0 checked:before:opacity-100 transition-all"
          />
          <span className="font-inter font-normal text-[16px] leading-[24px] text-[#303030]">
            Remember me
          </span>
        </label>

        <Link
          href="/forgot-password"
          className="font-inter font-medium text-[16px] leading-[22px] text-[#024caa] hover:underline"
        >
          Forget password
        </Link>
      </div>

      <div className="h-[32px] shrink-0" />

      {/* Login Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full h-[56px] rounded-[8px] flex items-center justify-center drop-shadow-[0px_4px_3px_rgba(0,0,0,0.09)] transition-opacity hover:opacity-90 active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
        style={{
          backgroundImage:
            "linear-gradient(89.93deg, #023D88 0%, #2C6BBB 100%)",
        }}
      >
        <span className="font-inter font-medium text-[16px] text-white">
          {loading ? "Logging in..." : "Login"}
        </span>
      </button>

      <div className="h-[32px] shrink-0" />

      {/* Register Link */}
      <div className="flex gap-[8px] items-center justify-center text-[16px]">
        <span className="font-inter font-normal leading-[24px] text-[#787878]">
          Not register yet?
        </span>
        <Link
          href="/signup"
          className="font-inter font-medium leading-[22px] text-[#024caa] hover:underline"
        >
          Create an account
        </Link>
      </div>

      <div className="h-[24px] shrink-0" />

      {/* Divider */}
      <div className="w-full flex items-center justify-center gap-[8px]">
        <div
          className="flex-1 h-px bg-[#a5e079] bg-opacity-0"
          style={{
            backgroundImage:
              "url('/assets/arrow-down.svg')" /* Placeholder for the line if needed, Figma says imgLine7. Let's just use CSS border */,
          }}
        />
        {/* We can just use standard border instead of the line image, as it's cleaner. */}
        <div className="flex-1 border-t border-[#e4e4e4]" />
        <span className="font-inter font-medium text-[16px] leading-[22px] text-black opacity-60 px-2">
          Or
        </span>
        <div className="flex-1 border-t border-[#e4e4e4]" />
      </div>

      <div className="h-[24px] shrink-0" />

      {/* Google Login Button */}
      <button
        type="button"
        className="w-full h-[56px] rounded-[8px] border border-[#303030] bg-white flex items-center justify-center gap-[10px] transition-colors hover:bg-gray-50 active:scale-[0.99]"
      >
        <div className="relative size-[18px]">
          <Image
            src="/assets/google-logo.svg"
            alt="Google"
            fill
            className="object-contain"
          />
        </div>
        <span className="font-roboto font-medium text-[14px] text-[#1f1f1f]">
          Login with Google
        </span>
      </button>
    </form>
  );
}
