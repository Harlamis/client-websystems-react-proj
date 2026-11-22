import { Outlet } from "react-router";
import { Toast } from "../components/Toast";
import { Header } from "../components/Header";
export const AppLayout = () => {
  return (
    <div className="min-h-screen px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Header />
        <main className="mt-8 space-y-6">
          <Outlet />
        </main>
      </div>
      <Toast />
    </div>
  );
};
