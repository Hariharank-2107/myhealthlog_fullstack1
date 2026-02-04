import { Outlet } from "react-router-dom";
import AdminNavbar from "../components/admin/AdminNavbar";

export default function AdminLayout() {
  return (
    <div className="min-vh-100 bg-grid-pattern">

      {/* TOP NAVBAR */}
      <AdminNavbar />

      {/* PAGE CONTENT */}
      <main className="container-fluid px-5 pt-4">
        <Outlet />
      </main>

    </div>
  );
}
