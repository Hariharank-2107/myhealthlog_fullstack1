import { Outlet } from "react-router-dom";
import PatientNavbar from "../components/patient/PatientNavbar";

export default function PatientLayout() {
  return (
    <div className="min-vh-100 bg-grid-pattern">
      <PatientNavbar />

      <main className="container py-4">
        <Outlet />
      </main>
    </div>
  );
}
