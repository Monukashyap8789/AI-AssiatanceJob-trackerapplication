import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";

interface AuthFormProps {
  mode: "login" | "register";
  onSubmit: (payload: { email: string; password: string }) => Promise<void>;
  isLoading: boolean;
  error?: string;
}

export function AuthForm({ mode, onSubmit, isLoading, error }: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await onSubmit({ email, password });
  }

  const isLogin = mode === "login";

  return (
    <div className="mx-auto mt-20 w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-8 shadow-sm">
      <h1 className="text-3xl font-semibold text-[var(--text)]">
        {isLogin ? "Welcome back" : "Create your account"}
      </h1>
      <p className="mt-2 text-sm text-[var(--muted)]">
        {isLogin ? "Track every opportunity in one board." : "Start organizing your applications with AI."}
      </p>

      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="mb-1 block text-sm font-medium">Email</label>
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2 outline-none focus:border-[var(--brand)]"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Password</label>
          <input
            required
            minLength={8}
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-xl border border-[var(--border)] bg-white px-3 py-2 outline-none focus:border-[var(--brand)]"
          />
        </div>

        {error && <p className="text-sm text-[var(--danger)]">{error}</p>}

        <button
          disabled={isLoading}
          className="w-full rounded-xl bg-[var(--brand)] px-3 py-2 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Please wait..." : isLogin ? "Sign in" : "Create account"}
        </button>
      </form>

      <p className="mt-5 text-sm text-[var(--muted)]">
        {isLogin ? "Need an account? " : "Already have an account? "}
        <Link className="font-semibold text-[var(--brand)]" to={isLogin ? "/register" : "/login"}>
          {isLogin ? "Register" : "Login"}
        </Link>
      </p>
    </div>
  );
}
