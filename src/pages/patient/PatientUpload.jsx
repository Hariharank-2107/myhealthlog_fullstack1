import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function PatientUpload() {
  const navigate = useNavigate();

  const [files, setFiles] = useState([]);

  const ledgers = [
    {
      id: 1,
      title: "Blood Test Report",
      hospital: "City General Hospital",
      color: "bg-primary-subtle border-primary",
    },
    {
      id: 2,
      title: "Dental Prescription",
      hospital: "Smile Care Clinic",
      color: "bg-success-subtle border-success",
    },
    {
      id: 3,
      title: "Vaccination Card",
      hospital: "University Health Center",
      color: "bg-warning-subtle border-warning",
    },
    {
      id: 4,
      title: "X-Ray Right Ankle",
      hospital: "Sports Medical Clinic",
      color: "bg-info-subtle border-info",
    },
  ];

  const handleUpload = () => {
    if (!files.length) {
      alert("Attach files first 📄");
      return;
    }

    alert("Document uploaded ✅");
    setFiles([]);
  };

  return (
    <div className="container py-4">

      {/* HEADER */}
      <div className="mb-4">
        <h4 className="fw-bold">Upload Medical Documents</h4>
        <p className="text-muted">
          Securely store prescriptions, lab reports, and vaccination history.
        </p>
      </div>

      <div className="row g-4">

        {/* LEFT PANEL */}
        <div className="col-lg-4">

          {/* UPLOAD BOX */}
          <div className="bg-white rounded-4 shadow-sm p-4 mb-4">

            <h6 className="fw-semibold mb-3">
              Add New Health Data
            </h6>

            <input
              type="file"
              multiple
              className="form-control mb-3"
              onChange={(e) =>
                setFiles([...e.target.files])
              }
            />

            <button
              onClick={handleUpload}
              className="btn btn-brand w-100"
            >
              Save & Upload Document
            </button>

          </div>

          {/* RECORD DETAILS */}
          <div className="bg-white rounded-4 shadow-sm p-4">

            <h6 className="fw-semibold mb-3">
              Record Details
            </h6>

            <input
              placeholder="Hospital / Clinic Name"
              className="form-control mb-2"
            />

            <input
              type="date"
              className="form-control mb-3"
            />

          </div>

        </div>

        {/* RIGHT LEDGERS */}
        <div className="col-lg-8">

          <div className="d-flex justify-content-between align-items-center mb-3">

            <h6 className="fw-semibold mb-0">
              Health Ledger
            </h6>

            <select className="form-select form-select-sm w-auto">
              <option>Sort by Date</option>
              <option>Newest</option>
              <option>Oldest</option>
            </select>

          </div>

          <div className="row g-3">

            {ledgers.map((l) => (
              <div key={l.id} className="col-md-6">

                <div
                  onClick={() =>
                    navigate(
                      `/patient/upload/${l.id}`
                    )
                  }
                  className={`rounded-4 shadow-sm p-3 border ${l.color}`}
                  style={{
                    cursor: "pointer",
                    transition:
                      "transform .15s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform =
                      "translateY(-2px)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform =
                      "none")
                  }
                >

                  <div className="fw-semibold">
                    {l.title}
                  </div>

                  <div className="small text-muted">
                    {l.hospital}
                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}
