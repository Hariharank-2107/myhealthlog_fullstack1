import { Link } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";

export default function SignupPage() {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-grid-pattern p-4">
      <div className="row w-100 shadow-lg overflow-hidden bg-white" style={{ maxWidth: '1000px', borderRadius: '24px' }}>

        {/* LEFT PANEL */}
        <div className="col-md-5 bg-gradient-brand p-5 d-flex flex-column justify-content-center text-white">
          <h2 className="fw-bold display-6 mb-3">Join MyHealthLog</h2>
          <p className="lead fw-light mb-4 text-white-50">
            Start your journey towards better health management today.
          </p>
          <ul className="list-unstyled d-grid gap-3 opacity-75">
            <li className="d-flex gap-2"><span>✓</span> <span>Centralized Records</span></li>
            <li className="d-flex gap-2"><span>✓</span> <span>Doctor Access Portal</span></li>
            <li className="d-flex gap-2"><span>✓</span> <span>Family Account Management</span></li>
          </ul>
        </div>

        {/* FORM PANEL */}
        <div className="col-md-7 p-5 bg-white d-flex flex-column justify-content-center">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold mb-0">Create Account</h4>
            <Link to="/" className="btn-close"></Link>
          </div>

          <form className="row g-3">

            <div className="col-md-6">
              <div className="form-floating">
                <input type="text" className="form-control" id="fname" placeholder="Full Name" />
                <label htmlFor="fname">Full Name</label>
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-floating">
                <input type="tel" className="form-control" id="phone" placeholder="Phone" />
                <label htmlFor="phone">Phone Number</label>
              </div>
            </div>

            <div className="col-12">
              <div className="form-floating">
                <input type="email" className="form-control" id="email" placeholder="Email" />
                <label htmlFor="email">Email Address</label>
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-floating">
                <input type="password" class="form-control" id="pass" placeholder="Password" />
                <label htmlFor="pass">Password</label>
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-floating">
                <input type="password" class="form-control" id="cpass" placeholder="Confirm" />
                <label htmlFor="cpass">Confirm Password</label>
              </div>
            </div>

            <div className="col-12 mt-4">
              <button className="btn btn-brand w-100 py-3 shadow-sm rounded-pill">
                Create Account
              </button>
            </div>

            <div className="col-12 text-center mt-3">
              <p className="small text-muted">
                Already have an account? <Link to="/login" className="fw-bold text-brand text-decoration-none">Log in</Link>
              </p>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}
