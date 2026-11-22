import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router";
import { AuthContextProvider } from "./context/AuthContextProvider";
import { AppLayout } from "./layouts/AppLayout";
import { ProfilePage } from "./pages/ProfilePage";
import { LoginPage } from "./pages/LoginPage";
import { TaskDetailsPage } from "./pages/TaskDetailsPage";
import { TasksPage } from "./pages/TasksPage";
import { RedirectAuthenticated, RequireAuth } from "./routes/RouteGuards";

function App() {
  return (
    <BrowserRouter>
      <AuthContextProvider>
        <Routes>
          <Route element={<RequireAuth />}>
            <Route element={<AppLayout />}>
              <Route path="/" element={<TasksPage />} />
              <Route path="/task/:id" element={<TaskDetailsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Route>
          </Route>
          <Route element={<RedirectAuthenticated />}>
            <Route path="/login" element={<LoginPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthContextProvider>
    </BrowserRouter>
  );
}

export default App;
