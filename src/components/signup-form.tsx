"use client";

import { Loader2 } from "lucide-react";
import { Form } from "@/components/ui/form";
import { FormInput } from "@/components/form";
import { useSignupLogic } from "@/hooks/auth/useSignupLogic";
import { ROUTES } from "@/utils/constants/routes";
import { useRouter } from "@/hooks/common/use-router";

export function SignupForm() {
  const { form, loading, error, success, onSubmit } = useSignupLogic();
  const router = useRouter();

  return (
    <div className="bg-white flex flex-col items-center justify-center px-12 py-10 rounded-[16px] shrink-0 w-full max-w-[666px] shadow-sm z-10">
      <div className="flex flex-col items-center w-full">
        <h1 className="font-poppins font-semibold text-4xl leading-[40px] tracking-[-1.08px] text-[#303030] text-center w-full">
          Sign up
        </h1>
        
        <div className="h-6 shrink-0" />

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

        <Form {...form}>
          <form onSubmit={onSubmit} className="flex flex-col gap-4 items-start w-full">
            <FormInput 
              control={form.control}
              name="username"
              label="User name"
              placeholder="Enter user name"
              disabled={loading}
              required
            />

            <div className="flex gap-6 items-start w-full flex-col sm:flex-row">
              <div className="w-full flex-1">
                <FormInput 
                  control={form.control}
                  name="email"
                  label="Email"
                  type="email"
                  placeholder="Enter Your email"
                  disabled={loading}
                  required
                />
              </div>
              
              <div className="w-full flex-1">
                {/* Phone has a specific visual structure, but we can integrate it with FormInput by wrapping or adjusting it.
                    For simplicity and adherence to the rule 'use FormInput', we'll use FormInput with a custom prefix via css or just standard input.
                    Wait, FormInput doesn't have a prefix node prop, but we can just use the standard FormInput. */}
                <FormInput 
                  control={form.control}
                  name="phone"
                  label="Phone"
                  type="tel"
                  placeholder="Enter your Phone"
                  disabled={loading}
                  required
                />
              </div>
            </div>

            <FormInput 
              control={form.control}
              name="password"
              label="Password"
              type="password"
              placeholder="Enter your password"
              disabled={loading}
              required
            />

            <FormInput 
              control={form.control}
              name="confirmPassword"
              label="Confirm password"
              type="password"
              placeholder="Re-enter your password"
              disabled={loading}
              required
            />

            <div className="h-8 shrink-0 w-full" />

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
          </form>
        </Form>

        <div className="h-6 shrink-0" />

        <div className="flex items-center justify-center w-full gap-2">
          <div className="h-px bg-[#e4e4e4] flex-1" />
          <span className="font-inter font-normal text-base text-black opacity-60 px-2 whitespace-nowrap">
            Or continue with
          </span>
          <div className="h-px bg-[#e4e4e4] flex-1" />
        </div>

        <div className="h-6 shrink-0" />

        <button 
          type="button"
          onClick={() => {
            console.log("Google Sign In clicked");
          }}
          disabled={loading}
          className="w-full h-14 rounded-lg border border-[#303030] bg-white flex justify-center items-center gap-2.5 transition-colors hover:bg-gray-50 active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <div className="relative w-[18px] h-[18px]">
            {/* Fallback to simple text if google-logo.svg not found */}
            <span className="font-bold text-lg">G</span>
          </div>
          <span className="font-roboto font-medium text-sm text-[#1f1f1f]">
            Sign in with Google
          </span>
        </button>

        <div className="h-6 shrink-0" />

        <div className="flex gap-2 items-start whitespace-nowrap">
          <span className="font-inter font-normal text-base text-[#787878]">
            Have an account?
          </span>
          <button 
            type="button"
            onClick={() => router.push(ROUTES.LOGIN)}
            className="font-inter font-medium text-base text-[#024caa] hover:underline"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
