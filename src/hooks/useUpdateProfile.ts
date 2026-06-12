import userApi from "@/app/infrastructure/api/user.api";
import type { UpdateProfileDto } from "@/app/infrastructure/http/types/update-user";
import type { ApiError } from "@/app/types/basic.type";
import type { AxiosError } from "axios";
import { useState } from "react";
import { toast } from "sonner";

export function useUpdateProfile() {
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const updateProfile = async (
    payload: UpdateProfileDto
  ) => {
    setErrors([]);
    setIsLoading(true);

    try {
      const profileData = await userApi.updateMyProfile(payload);
      toast.success('Update complete')

      return profileData
    }catch(error) {
      const axiosError = error as AxiosError<ApiError>;
      const messages = axiosError.response?.data?.message;

      setErrors(
        Array.isArray(messages)
          ? messages
          : [messages ?? 'Unexpected error']
      );
    } finally {
      setIsLoading(false);
    }
  };

  return {
    updateProfile,
    isLoading,
    errors
  };
}