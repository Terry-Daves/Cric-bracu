import { Routes, Route } from "react-router-dom";
import PublicLayout from "./app/layouts/PublicLayout.jsx";
import DashboardLayout from "./app/layouts/DashboardLayout.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Auth/Login.jsx";
import Register from "./pages/Auth/Register.jsx";
import AdminDashboard from "./pages/Dashboard/AdminDashboard.jsx";
import PlayerDashboard from "./pages/Dashboard/PlayerDashboard.jsx";
import PublicationDashboard from "./pages/Dashboard/PublicationDashboard.jsx";
import BlogDashboard from "./pages/Dashboard/BlogDashboard.jsx";
import { RoutesMap } from "./routes/routeConfig.js";

// Top-level routes only, keep page details inside each feature folder.
export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path={RoutesMap.home.path} element={<Home />} />
        <Route path={RoutesMap.login.path} element={<Login />} />
        <Route path={RoutesMap.register.path} element={<Register />} />
      </Route>

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route path="admin" element={<AdminDashboard />} />
        <Route path="player" element={<PlayerDashboard />} />
        <Route path="publication" element={<PublicationDashboard />} />
        <Route path="blog" element={<BlogDashboard />} />
      </Route>
    </Routes>
  );
}
