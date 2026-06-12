import userApi from "@/app/infrastructure/api/user.api";
import type { UserResponseDto } from "@/app/infrastructure/http/types/response/user-response";
import { useEffect, useState } from "react";

export function useProfile() {
  const [profile, setProfile] = useState<UserResponseDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const loadProfile = async () => {
      try {
        setError(null);

        const data = await userApi.getMyProfile();

        if (mounted) {
          setProfile(data);
        }
      } catch {
        if (mounted) {
          setError('Failed to load profile');
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      mounted = false;
    };
  }, []);

  return {
    profile,
    setProfile,
    isLoading,
    error,
  };
}