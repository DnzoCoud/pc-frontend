import authApi from "@/app/infrastructure/api/auth.api";
import type { CreateUserDto } from "@/app/infrastructure/http/types/create-user";
import type { ApiError } from "@/app/types/basic.type";
import type { AxiosError } from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner"

export function useRegister() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const register = async (payload: CreateUserDto) => {
    setErrors([]);
    setIsLoading(true);

    try {
      await authApi.register(payload);

      toast.success("All done! :)")

      navigate('/login');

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
    register,
    isLoading,
    errors,
  };
}