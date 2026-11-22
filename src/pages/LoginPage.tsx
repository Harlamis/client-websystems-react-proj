import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router";
import { z } from "zod";
import { useAuthContext } from "../hooks/useAuthContext";

const loginSchema = z.object({
  username: z.string().trim().min(1, "Введіть ім’я користувача."),
  password: z.string().min(1, "Введіть пароль."),
});

type LoginFields = z.infer<typeof loginSchema>;

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

export const LoginPage = () => {
  const { login } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFields>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  const onSubmit = async (values: LoginFields) => {
    setFormError(null);
    try {
      await login(values);
      const from = location.state?.from;
      navigate(
        typeof from?.pathname === "string" && from.pathname.startsWith("/")
          ? from.pathname
          : "/",
        { replace: true },
      );
    } catch (error) {
      setFormError(
        error instanceof Error && error.message
          ? error.message
          : "Не вдалося увійти. Перевірте з’єднання та спробуйте ще раз.",
      );
    }
  };

  return (
    <main className="min-h-screen px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-md">
        <header className="rounded-3xl bg-indigo-700 px-6 py-8 text-white shadow-lg shadow-indigo-950/10 sm:px-8">
          <h1 className="text-3xl font-bold tracking-tight">Study Planner</h1>
          <p className="mt-2 text-sm text-indigo-100">
            Увійдіть, щоб переглянути свої завдання.
          </p>
        </header>
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-xl font-bold text-slate-900">Вхід</h2>
          <form
            className="mt-5 space-y-4"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
          >
            <div>
              <label
                className="text-sm font-medium text-slate-700"
                htmlFor="username"
              >
                Ім’я користувача
              </label>
              <input
                autoComplete="username"
                className={fieldClassName}
                id="username"
                {...register("username")}
                aria-invalid={Boolean(errors.username)}
                aria-describedby={errors.username ? "username-error" : undefined}
              />
              {errors.username && (
                <p className="mt-1 text-sm text-rose-700" id="username-error">
                  {errors.username.message}
                </p>
              )}
            </div>
            <div>
              <label
                className="text-sm font-medium text-slate-700"
                htmlFor="password"
              >
                Пароль
              </label>
              <input
                autoComplete="current-password"
                className={fieldClassName}
                id="password"
                type="password"
                {...register("password")}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? "password-error" : undefined}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-rose-700" id="password-error">
                  {errors.password.message}
                </p>
              )}
            </div>
            {formError && (
              <p className="text-sm text-rose-700" role="alert">
                {formError}
              </p>
            )}
            <button
              className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? "Вхід…" : "Увійти"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
};
