import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { login } from "../api/authApi";
import { AuthForm } from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";

export function LoginPage() {
  const navigate = useNavigate();
  const { setAuth } = useAuth();

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      setAuth(data.token, data.user);
      navigate("/");
    }
  });

  const errorMessage =
    mutation.error && typeof mutation.error === "object" && "message" in mutation.error
      ? String((mutation.error as { message: string }).message)
      : undefined;

  return (
    <AuthForm
      mode="login"
      isLoading={mutation.isPending}
      error={
        errorMessage === "Network Error"
          ? "Cannot reach backend API. Ensure backend is running on http://localhost:4000."
          : errorMessage
      }
      onSubmit={async (payload) => {
        await mutation.mutateAsync(payload);
      }}
    />
  );
}
