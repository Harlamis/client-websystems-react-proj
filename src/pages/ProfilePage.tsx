import { useState } from "react";
import { Link } from "react-router";
import { useAuthContext } from "../hooks/useAuthContext";

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-900";

export const ProfilePage = () => {
  const { user } = useAuthContext();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const hasPassword = Boolean(user?.password);

  if (!user) {
    return (
      <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
        Дані профілю недоступні.
      </p>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-xl font-bold text-slate-900">Профіль користувача</h2>
      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-sm font-medium text-slate-700">
            Ім’я користувача
          </dt>
          <dd className={fieldClassName}>{user.username}</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-slate-700">Електронна пошта</dt>
          <dd className={fieldClassName}>{user.email}</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-slate-700">Пароль</dt>
          <div className="mt-1.5 flex gap-2">
            <input
              aria-label="Пароль"
              className={`${fieldClassName} mt-0`}
              readOnly
              type={isPasswordVisible ? "text" : "password"}
              value={user.password || ""}
            />
            <button
              className="shrink-0 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              disabled={!hasPassword}
              onClick={() => setIsPasswordVisible((visible) => !visible)}
              type="button"
            >
              {isPasswordVisible ? "Приховати" : "Показати"}
            </button>
          </div>
          {!hasPassword && (
            <p className="mt-1 text-xs text-slate-500">
              Пароль не повертається сервером з міркувань безпеки.
            </p>
          )}
        </div>
      </dl>
      <Link
        className="mt-6 inline-flex rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
        to="/"
      >
        До завдань
      </Link>
    </section>
  );
};
