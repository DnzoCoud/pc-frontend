import authApi from "@/app/infrastructure/api/auth.api";
import type { ApiError } from "@/app/types/basic.type";
import type { AxiosError } from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";

export function useLogout() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<string[]>([]);

  const logout = async () => {
    try {
      setLoading(true)
      await authApi.logout()
      localStorage.removeItem('token');

      navigate('/login', {
        replace: true,
      });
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
      setLoading(false)
    }
  };

  return { logout, loading, errors };
}