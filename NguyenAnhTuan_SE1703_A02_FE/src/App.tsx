import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { HomePage, LoginPage, AdminPage, StaffPage, LecturePage, UnauthorizedPage } from "./pages";
import AdminLayout from './components/layouts/AdminLayout';
import StaffLayout from './components/layouts/StaffLayout';
import PublicLayout from './components/layouts/PublicLayout';
import UsersPage from './pages/features/admins/pages/UsersPage';
import CategoriesPage from './pages/features/staffs/pages/CategoriesPage';
import NewsPage from './pages/features/staffs/pages/NewsPage';
// ProtectedRoute is no longer needed for the home route; role and other routes still use RoleProtectedRoute
import RoleProtectedRoute from "./components/RoleProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/",
    element: (
      <PublicLayout>
        <HomePage />
      </PublicLayout>
    ),
  },
  {
    path: "/admin",
    element: (
      <RoleProtectedRoute allowedRoles={["admin"]}>
        <AdminLayout>
          <AdminPage />
        </AdminLayout>
      </RoleProtectedRoute>
    ),
  },
  {
    path: "/admin/users",
    element: (
      <RoleProtectedRoute allowedRoles={["admin"]}>
        <AdminLayout>
          <UsersPage />
        </AdminLayout>
      </RoleProtectedRoute>
    ),
  },
  {
    path: "/staff",
    element: (
      <RoleProtectedRoute allowedRoles={["staff"]}>
        <StaffLayout>
          <StaffPage />
        </StaffLayout>
      </RoleProtectedRoute>
    ),
  },
  {
    path: "/staff/categories",
    element: (
      <RoleProtectedRoute allowedRoles={["staff"]}>
        <StaffLayout>
          <CategoriesPage />
        </StaffLayout>
      </RoleProtectedRoute>
    ),
  },
  {
    path: "/staff/news",
    element: (
      <RoleProtectedRoute allowedRoles={["staff"]}>
        <StaffLayout>
          <NewsPage />
        </StaffLayout>
      </RoleProtectedRoute>
    ),
  },
  {
    path: "/lecture",
    element: (
      <RoleProtectedRoute allowedRoles={["lecture"]}>
        <LecturePage />
      </RoleProtectedRoute>
    ),
  },
  {
    path: "/unauthorized",
    element: <UnauthorizedPage />,
  },
]);
function App() {
  return <RouterProvider router={router} />;
}

export default App;
