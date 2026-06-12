import type { LoginPayload } from "@/app/infrastructure/http/types/login-payload.type";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLogin } from "@/hooks/useLogin";
import { useState } from "react";

interface FormErrors {
  login?: string;
  password?: string;
}

export default function LoginPage() {
  const { login, errors, isLoading } = useLogin();

  const [credentials, setCredentials] = useState<LoginPayload>({
    email: "",
    password: "",
  });

  const validate = () => {
    const newErrors: FormErrors = {};

    if (!credentials.email.trim()) {
      newErrors.login = "Login is required";
    }

    if (!credentials.password) {
      newErrors.password = "Password is required";
    } else if (credentials.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleChange =
    (field: keyof LoginPayload) =>
      (event: React.ChangeEvent<HTMLInputElement>) => {
        setCredentials((prev) => ({
          ...prev,
          [field]: event.target.value,
        }));
      };

  const handleSubmit = async (
    event: React.SubmitEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!validate()) return;

    await login(credentials);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-center text-2xl">
            Sign In
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="login">Login</Label>

              <Input
                id="login"
                type="email"
                value={credentials.email}
                onChange={handleChange("email")}
                placeholder="Enter your login"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>

              <Input
                id="password"
                type="password"
                value={credentials.password}
                onChange={handleChange("password")}
                placeholder="Enter your password"
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Login'}
            </Button>

            {errors.length > 0 && (
              <ul className="rounded-md border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive">
                {errors.map((error) => (
                  <li key={error}>• {error}</li>
                ))}
              </ul>
            )}

            <Label>Don't have an account? <a href="/register" className="text-sky-600 underline">click here!</a></Label>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
