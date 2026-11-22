import { useAuthContext } from "../hooks/useAuthContext";
import { Link } from "react-router";

export const Header = () => {
  const { user, isAuthenticated, logout } = useAuthContext();
  return (
    <header className="rounded-3xl bg-indigo-700 px-6 py-8 text-white shadow-lg shadow-indigo-950/10 sm:px-8">
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        Study Planner
      </h1>
      {isAuthenticated && (
        <nav className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            className="text-sm font-semibold text-indigo-100 underline-offset-4 hover:underline"
            to="/"
          >
            Мої завдання
          </Link>
          <span className="text-sm text-indigo-100">
            {user?.username ?? ""}
          </span>
          <Link
            className="text-sm font-semibold text-indigo-100 underline-offset-4 hover:underline"
            to="/profile"
          >
            Профіль
          </Link>
          <button
            className="rounded-lg border border-indigo-400 px-3 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600"
            onClick={logout}
            type="button"
          >
            Вийти
          </button>
        </nav>
      )}
    </header>
  );
};
