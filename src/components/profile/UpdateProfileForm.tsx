import type { UserResponseDto } from "@/app/infrastructure/http/types/response/user-response";
import { useUpdateProfile } from "@/hooks/useUpdateProfile";
import { useState } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";

interface Props {
  profile: UserResponseDto;
  onSuccess: (profile: UserResponseDto) => void;
}

export function UpdateProfileForm({
  profile,
  onSuccess,
}: Props) {
  const { updateProfile, isLoading, errors: errorsApi } =
    useUpdateProfile();

  const [form, setForm] = useState({
    name: profile.name,
    email: profile.email,
    phoneNumber: profile.phoneNumber,
  });

  const [errors, setErrors] = useState<
    Record<string, string>
  >({});

  const validate = () => {
    const nextErrors: Record<string, string> = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Name is required';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Email is required';
    }

    if (!form.phoneNumber.trim()) {
      nextErrors.phoneNumber =
        'Phone number is required';
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const updateField =
    (field: keyof typeof form) =>
      (event: React.ChangeEvent<HTMLInputElement>) => {
        setForm((prev) => ({
          ...prev,
          [field]: event.target.value,
        }));
      };

  const handleSubmit = async (
    event: React.SubmitEvent
  ) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    const updatedProfile =
      await updateProfile(form);

    if (updatedProfile) {
      onSuccess(updatedProfile);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <div>
        <Label>Name</Label>

        <Input
          value={form.name}
          onChange={updateField('name')}
        />

        {errors.name && (
          <p className="text-sm text-destructive">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <Label>Email</Label>

        <Input
          value={form.email}
          onChange={updateField('email')}
        />

        {errors.email && (
          <p className="text-sm text-destructive">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <Label>Phone Number</Label>

        <Input
          value={form.phoneNumber}
          onChange={updateField('phoneNumber')}
        />

        {errors.phoneNumber && (
          <p className="text-sm text-destructive">
            {errors.phoneNumber}
          </p>
        )}
      </div>

      <Button
        className="w-full"
        disabled={isLoading}
      >
        {isLoading
          ? 'Saving...'
          : 'Update Profile'}
      </Button>
      {errorsApi.length > 0 && (
        <ul className="rounded-md border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive">
          {errorsApi.map((error) => (
            <li key={error}>• {error}</li>
          ))}
        </ul>
      )}
    </form>
  );
}