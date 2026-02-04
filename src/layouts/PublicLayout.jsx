import { Outlet, Link } from "react-router-dom";

export default function PublicLayout() {
  return (
    <>
      <nav className="navbar bg-white px-4 py-3 shadow-sm">
        <Link className="navbar-brand" to="/">
          MyHealthLog
        </Link>
        <div className="ms-auto d-flex align-items-center gap-2">
          <Link to="/login" className="btn btn-outline-secondary rounded-pill px-4">
            Login
          </Link>
          <Link to="/doctor/access" className="btn btn-brand rounded-pill px-4">
            Doctor
          </Link>
        </div>
      </nav>
      <Outlet />
    </>
  );
}
