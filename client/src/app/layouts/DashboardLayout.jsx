import { Outlet } from "react-router-dom";
import Sidebar from "../../components/common/Sidebar.jsx";

// Dashboard shell for role-based areas.
export default function DashboardLayout() {
  return (
    <div className="min-h-screen grid grid-cols-[240px_1fr]">
      <Sidebar />
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}
