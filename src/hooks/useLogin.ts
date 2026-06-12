import authApi from "@/app/infrastructure/api/auth.api";
import type { LoginPayload } from "@/app/infrastructure/http/types/login-payload.type";
import type { ApiError } from "@/app/types/basic.type";
import type { AxiosError } from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export function useLogin() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const login = async (credentials: LoginPayload) => {
    setErrors([]);
    setIsLoading(true);

    try {
      const result = await authApi.login(credentials);

      localStorage.setItem('token', result.accessToken);

      toast.success(`Welcome!, ${result.user.name} 👌`)

      navigate('/');

      return true;
    } catch (error) {
      const axiosError = error as AxiosError<ApiError>;

      const messages = axiosError.response?.data?.message;

      setErrors(
        Array.isArray(messages)
          ? messages
          : [messages ?? 'Unexpected error']
      );

      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    login,
    errors,
    isLoading,
  };
}