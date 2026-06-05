import { useState } from "react";
import { useRouter } from "@/hooks/common/use-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, SignupFormData } from "@/utils/schemas/auth.schema";
import { registerAPI } from "@/lib/api/user/auth-api";
import { ROUTES } from "@/utils/constants/routes";

export const useSignupLogic = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const form = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: SignupFormData) => {
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      await registerAPI({
        username: data.username,
        email: data.email,
        phone: `+84${data.phone}`,
        password: data.password,
      });

      setSuccess("Account created successfully! Redirecting...");
      
      setTimeout(() => {
        router.push(ROUTES.LOGIN);
      }, 2000);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    form,
    loading,
    error,
    success,
    onSubmit: form.handleSubmit(onSubmit),
  };
};
