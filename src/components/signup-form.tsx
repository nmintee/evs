"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ChevronDown, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { authService } from "@/services/auth.service";

export function SignupForm() {
  const router = useRouter();

  // State
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Handlers
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Validation
    if (!formData.username || !formData.email || !formData.phone || !formData.password || !formData.confirmPassword) {
      setError("Please fill out all fields.");
      return;
    }

    if (formData.password.length < 8) {
      setError("password must be longer than or equal to 8 characters");
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).+$/;
    if (!passwordRegex.test(formData.password)) {
      setError("Password must contain at least one uppercase letter, one lowercase letter, one number and one special character");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await authService.register({
        username: formData.username,
        email: formData.email,
        phone: `+84${formData.phone}`,
        password: formData.password,
      });

      setSuccess("Account created successfully! Redirecting...");
      
      // Navigate to login after 2 seconds
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white flex flex-col items-center justify-center px-12 py-10 rounded-[16px] shrink-0 w-full max-w-[666px] shadow-sm z-10">
      <div className="flex flex-col items-center w-full">
        {/* Heading */}
        <h1 className="font-poppins font-semibold text-4xl leading-[40px] tracking-[-1.08px] text-[#303030] text-center w-full">
          Sign up
        </h1>
        
        <div className="h-6 shrink-0" />

        {/* Error / Success Messages */}
        {error && (
          <div className="w-full p-3 mb-4 text-sm text-red-600 bg-red-50 rounded-lg border border-red-200">
            {error}
          </div>
        )}
        {success && (
          <div className="w-full p-3 mb-4 text-sm text-green-600 bg-green-50 rounded-lg border border-green-200">
            {success}
          </div>
        )}

        {/* Form Fields */}
        <div className="flex flex-col gap-4 items-start w-full">
          {/* User name */}
          <div className="flex flex-col gap-2 items-start w-full">
            <label className="font-inter font-medium text-base leading-[22px] opacity-80 text-[#303030]">
              User name
            </label>
            <Input 
              type="text" 
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter user name" 
              className="h-10 px-4 py-3 rounded-lg border border-[#e4e4e4] text-sm text-[#303030] placeholder:text-[#b3b3b3] font-inter focus-visible:ring-1 focus-visible:ring-[#568acc] focus-visible:ring-offset-0"
              disabled={loading}
            />
          </div>

          {/* Email and Phone */}
          <div className="flex gap-6 items-start w-full flex-col sm:flex-row">
            {/* Email */}
            <div className="flex flex-col gap-2 items-start w-full flex-1">
              <label className="font-inter font-medium text-base leading-[22px] opacity-80 text-[#303030]">
                Email
              </label>
              <Input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter Your email" 
                className="h-10 px-4 py-3 rounded-lg border border-[#e4e4e4] text-sm text-[#303030] placeholder:text-[#b3b3b3] font-inter focus-visible:ring-1 focus-visible:ring-[#568acc] focus-visible:ring-offset-0"
                disabled={loading}
              />
            </div>
            
            {/* Phone */}
            <div className="flex flex-col gap-2 items-start w-full flex-1">
              <label className="font-inter font-medium text-base leading-[22px] opacity-80 text-[#303030]">
                Phone
              </label>
              <div className="relative w-full flex items-center">
                <div className="absolute left-0 top-0 bottom-0 flex items-center justify-center pl-3 pr-2 gap-1 pointer-events-none text-[#666] font-inter text-sm border-r border-[#e4e4e4] my-2">
                  <span>(+84)</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
                <Input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your Phone" 
                  className="h-10 pl-[82px] pr-4 py-3 rounded-lg border border-[#e4e4e4] text-sm text-[#303030] placeholder:text-[#b3b3b3] font-inter focus-visible:ring-1 focus-visible:ring-[#568acc] focus-visible:ring-offset-0"
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2 items-start w-full">
            <label className="font-inter font-medium text-base leading-[22px] opacity-80 text-[#303030]">
              Password
            </label>
            <div className="relative w-full">
              <Input 
                type={showPassword ? "text" : "password"} 
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password" 
                className="h-10 px-4 py-3 pr-10 rounded-lg border border-[#e4e4e4] text-sm text-[#303030] placeholder:text-[#b3b3b3] font-inter focus-visible:ring-1 focus-visible:ring-[#568acc] focus-visible:ring-offset-0"
                disabled={loading}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b3b3b3] hover:text-gray-500 transition-colors"
                disabled={loading}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Confirm password */}
          <div className="flex flex-col gap-2 items-start w-full">
            <label className="font-inter font-medium text-base leading-[22px] opacity-80 text-[#303030]">
              Confirm password
            </label>
            <div className="relative w-full">
              <Input 
                type={showConfirmPassword ? "text" : "password"} 
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password" 
                className="h-10 px-4 py-3 pr-10 rounded-lg border border-[#e4e4e4] text-sm text-[#303030] placeholder:text-[#b3b3b3] font-inter focus-visible:ring-1 focus-visible:ring-[#568acc] focus-visible:ring-offset-0"
                disabled={loading}
              />
              <button 
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b3b3b3] hover:text-gray-500 transition-colors"
                disabled={loading}
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        <div className="h-8 shrink-0" />

        {/* Sign Up Button */}
        <button 
          type="submit"
          disabled={loading}
          className="w-full h-14 rounded-lg flex justify-center items-center px-8 shadow-[0px_4px_3px_rgba(0,0,0,0.09)] transition-opacity hover:opacity-90 active:scale-[0.99] bg-gradient-to-r from-[#023d88] to-[#2c6bbb] disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin text-white" />
          ) : (
            <span className="font-inter font-medium text-base text-white">
              Sign Up
            </span>
          )}
        </button>

        <div className="h-6 shrink-0" />

        {/* Divider */}
        <div className="flex items-center justify-center w-full gap-2">
          <div className="h-px bg-[#e4e4e4] flex-1" />
          <span className="font-inter font-normal text-base text-black opacity-60 px-2 whitespace-nowrap">
            Or continue with
          </span>
          <div className="h-px bg-[#e4e4e4] flex-1" />
        </div>

        <div className="h-6 shrink-0" />

        {/* Google Sign In */}
        <button 
          type="button"
          onClick={() => {
            // For now, this is a placeholder or you can redirect to OAuth
            console.log("Google Sign In clicked");
          }}
          disabled={loading}
          className="w-full h-14 rounded-lg border border-[#303030] bg-white flex justify-center items-center gap-2.5 transition-colors hover:bg-gray-50 active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <div className="relative w-[18px] h-[18px]">
            <Image
              src="/google-logo.svg"
              alt="Google"
              fill
              className="object-contain"
            />
          </div>
          <span className="font-roboto font-medium text-sm text-[#1f1f1f]">
            Sign in with Google
          </span>
        </button>

        <div className="h-6 shrink-0" />

        {/* Login Link */}
        <div className="flex gap-2 items-start whitespace-nowrap">
          <span className="font-inter font-normal text-base text-[#787878]">
            Have an account?
          </span>
          <button 
            type="button"
            onClick={() => router.push("/login")}
            className="font-inter font-medium text-base text-[#024caa] hover:underline"
          >
            Login
          </button>
        </div>
      </div>
    </form>
  );
}
