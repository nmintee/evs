import { useState } from "react";
import { useRouter } from "@/hooks/common/use-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormData } from "@/utils/schemas/auth.schema";
import { loginAPI } from "@/lib/api/user/auth-api";
import { ROUTES } from "@/utils/constants/routes";

export const useLoginLogic = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setError(null);
    setLoading(true);

    try {
      await loginAPI({
        identifier: data.username,
        password: data.password,
      });

      // Navigate to dashboard
      router.push(ROUTES.DASHBOARD);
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
    onSubmit: form.handleSubmit(onSubmit),
  };
};
