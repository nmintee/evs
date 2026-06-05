"use client";

import { Link } from "@/i18n/navigation";
import { Loader2 } from "lucide-react";
import { Form } from "@/components/ui/form";
import { FormInput } from "@/components/form";
import { useLoginLogic } from "@/hooks/auth/useLoginLogic";
import { ROUTES } from "@/utils/constants/routes";

// Note: Ensure the ui components are available in the project for checkbox.
// If the original used raw inputs, we'll keep raw inputs for checkbox until FormCheckbox is created.

export function LoginForm() {
  const { form, loading, error, onSubmit } = useLoginLogic();

  return (
    <div className="bg-white w-full max-w-[666px] rounded-[16px] px-[48px] py-[40px] flex flex-col items-center justify-center shrink-0">
      <div className="w-full flex flex-col items-center justify-center gap-[10px]">
        <h1 className="font-poppins font-semibold text-[36px] leading-[40px] tracking-[-1.08px] text-[#303030] text-center w-full">
          Login
        </h1>
      </div>

      {error && (
        <div className="w-full p-3 mt-4 text-sm text-red-600 bg-red-50 rounded-lg border border-red-200 text-center">
          {error}
        </div>
      )}

      <div className="h-[24px] shrink-0" />

      <Form {...form}>
        <form onSubmit={onSubmit} className="w-full flex flex-col">
          <FormInput
            control={form.control}
            label="User name"
            name="username"
            type="text"
            placeholder="Enter your username"
            disabled={loading}
            required
          />

          <div className="h-[16px] shrink-0" />

          <FormInput
            control={form.control}
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            disabled={loading}
            required
          />

          <div className="h-[32px] shrink-0" />

          {/* Remember me & Forget password */}
          <div className="w-full flex items-start justify-between">
            <label className="flex items-center gap-[8px] cursor-pointer">
              {/* For simplicity we use standard checkbox, can migrate to FormCheckbox later */}
              <input
                type="checkbox"
                {...form.register("rememberMe")}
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

          <button
            type="submit"
            disabled={loading}
            className="w-full h-[56px] rounded-[8px] flex items-center justify-center drop-shadow-[0px_4px_3px_rgba(0,0,0,0.09)] transition-opacity hover:opacity-90 active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
            style={{
              backgroundImage: "linear-gradient(89.93deg, #023D88 0%, #2C6BBB 100%)",
            }}
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin text-white" />
            ) : (
              <span className="font-inter font-medium text-[16px] text-white">
                Login
              </span>
            )}
          </button>
        </form>
      </Form>

      <div className="h-[32px] shrink-0" />

      <div className="flex gap-[8px] items-center justify-center text-[16px]">
        <span className="font-inter font-normal leading-[24px] text-[#787878]">
          Not register yet?
        </span>
        <Link
          href={ROUTES.SIGNUP}
          className="font-inter font-medium leading-[22px] text-[#024caa] hover:underline"
        >
          Create an account
        </Link>
      </div>

      <div className="h-[24px] shrink-0" />

      <div className="w-full flex items-center justify-center gap-[8px]">
        <div className="flex-1 border-t border-[#e4e4e4]" />
        <span className="font-inter font-medium text-[16px] leading-[22px] text-black opacity-60 px-2">
          Or
        </span>
        <div className="flex-1 border-t border-[#e4e4e4]" />
      </div>

      <div className="h-[24px] shrink-0" />

      <button
        type="button"
        className="w-full h-[56px] rounded-[8px] border border-[#303030] bg-white flex items-center justify-center gap-[10px] transition-colors hover:bg-gray-50 active:scale-[0.99]"
      >
        <div className="relative size-[18px]">
          <span className="font-bold text-lg">G</span>
        </div>
        <span className="font-roboto font-medium text-[14px] text-[#1f1f1f]">
          Login with Google
        </span>
      </button>
    </div>
  );
}
