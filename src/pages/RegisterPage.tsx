import type { CreateUserDto } from "@/app/infrastructure/http/types/create-user";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRegister } from "@/hooks/useRegister";
import { useState } from "react";

interface FormErrors {
  name?: string;
  email?: string;
  phoneNumber?: string;
  password?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterPage() {
  const { register, isLoading, errors } = useRegister();

  const [form, setForm] = useState<CreateUserDto>({
    name: '',
    email: '',
    phoneNumber: '',
    password: '',
  });

  const [formErrors, setFormErrors] = useState<FormErrors>({});

  const validate = () => {
    const errors: FormErrors = {};

    if (!form.name.trim()) {
      errors.name = 'Name is required';
    }

    if (!form.email.trim()) {
      errors.email = 'Email is required';
    } else if (!EMAIL_REGEX.test(form.email)) {
      errors.email = 'Invalid email';
    }

    if (!form.phoneNumber.trim()) {
      errors.phoneNumber = 'Phone number is required';
    }

    if (!form.password) {
      errors.password = 'Password is required';
    } else if (form.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    setFormErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const updateField =
    (field: keyof CreateUserDto) =>
      (event: React.ChangeEvent<HTMLInputElement>) => {
        setForm((prev) => ({
          ...prev,
          [field]: event.target.value,
        }));

        if (formErrors[field]) {
          setFormErrors((prev) => ({
            ...prev,
            [field]: undefined,
          }));
        }
      };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!validate()) return;

    await register(form);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center text-2xl">
            Create Account
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            {errors.length > 0 && (
              <ul className="rounded-md border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive">
                {errors.map((error) => (
                  <li key={error}>• {error}</li>
                ))}
              </ul>
            )}

            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>

              <Input
                id="name"
                value={form.name}
                onChange={updateField('name')}
              />

              {formErrors.name && (
                <p className="text-sm text-destructive">
                  {formErrors.name}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>

              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={updateField('email')}
              />

              {formErrors.email && (
                <p className="text-sm text-destructive">
                  {formErrors.email}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phoneNumber">
                Phone Number
              </Label>

              <Input
                id="phoneNumber"
                value={form.phoneNumber}
                onChange={updateField('phoneNumber')}
              />

              {formErrors.phoneNumber && (
                <p className="text-sm text-destructive">
                  {formErrors.phoneNumber}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>

              <Input
                id="password"
                type="password"
                value={form.password}
                onChange={updateField('password')}
              />

              {formErrors.password && (
                <p className="text-sm text-destructive">
                  {formErrors.password}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading
                ? 'Creating account...'
                : 'Register'}
            </Button>

            <Label>Do you already have an account? <a href="/login" className="text-sky-600 underline">click here!</a></Label>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
