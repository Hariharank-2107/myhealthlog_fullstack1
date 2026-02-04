import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import BrandLogo from "../components/BrandLogo";

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const typed = email.trim().toLowerCase();

    // TEMP frontend-only routing logic
    if (typed === "patient@gmail.com") {
      navigate("/patient/dashboard");
  
    } else if (typed === "admin@gmail.com") {
      navigate("/admin/dashboard");
    } else {
      alert("Invalid Email");
    }
  };

  return (
    <div className="max-vh-100 d-flex align-items-center justify-content-center bg-grid-pattern p-4">

      <div className="row w-100 shadow-lg overflow-hidden bg-white" style={{ maxWidth: '1000px', borderRadius: '24px' }}>

        {/* LEFT PANEL */}
        <div className="col-md-6 bg-gradient-brand p-5 d-flex flex-column justify-content-center text-white position-relative overflow-hidden">

          <div className="position-relative z-1">
            <h2 className="fw-bold display-6 mb-3">Welcome Back!</h2>
            <p className="lead fw-light mb-5 text-white-50">
              Access your medical history, manage appointments, and stay on top of your health goals.
            </p>
            <div className="d-flex align-items-center gap-3">
              <div className="bg-white bg-opacity-25 p-3 rounded-circle">⚡</div>
              <div>
                <h6 className="mb-0 fw-bold">Fast & Secure</h6>
                <small className="text-white-50">End-to-end encrypted</small>
              </div>
            </div>
          </div>
        </div>

        {/* FORM PANEL */}
        <div className="col-md-6 p-5 bg-white d-flex flex-column justify-content-center">
          <div className="d-flex justify-content-end mb-4">
            <Link to="/" className="btn-close"></Link>
          </div>

          <div className="text-center mb-4">
            <BrandLogo size={40} />
            <h4 className="fw-bold mt-3">Log in to Account</h4>
            <p className="text-muted small">Enter your credentials to continue</p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* EMAIL */}
            <div className="form-floating mb-3">
              <input
                required
                type="text"
                className="form-control"
                id="emailInput"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label htmlFor="emailInput">Email</label>
            </div>

            {/* PASSWORD */}
            <div className="form-floating mb-3">
              <input
                required
                type="password"
                className="form-control"
                id="passInput"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <label htmlFor="passInput">Password</label>
            </div>

            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="form-check">
                <input className="form-check-input" type="checkbox" id="rememberMe" />
                <label className="form-check-label small text-muted" htmlFor="rememberMe">Remember me</label>
              </div>
              <Link to="/forgot-password" class="small text-decoration-none fw-semibold text-brand">Forgot password?</Link>
            </div>

            {/* SUBMIT */}
            <button className="btn btn-brand w-100 py-3 shadow-sm rounded-pill">
              Log in safely
            </button>

            <p className="text-center small mt-4 text-muted">
              Don’t have an account? <Link to="/signup" className="fw-bold text-brand text-decoration-none">Create one</Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
}
