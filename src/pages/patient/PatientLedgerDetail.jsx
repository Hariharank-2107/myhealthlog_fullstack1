import { useNavigate, useParams } from "react-router-dom";

export default function PatientLedgerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const ledger = {
    hospital: "Central General Hospital",
    title: "Blood Test Report",
    type: "Lab Report",
    date: "Oct 12, 2023",
    uploaded: "Oct 13, 2023",
    files: [
      { name: "CBC_Report.pdf", size: "1.2 MB" },
      { name: "Invoice.png", size: "420 KB" },
    ],
    rows: [
      { test: "Hemoglobin", value: "13.5", unit: "g/dL", range: "13–17" },
      { test: "WBC Count", value: "6.2", unit: "x10^9/L", range: "4–11" },
      { test: "Platelets", value: "245", unit: "x10^9/L", range: "150–400" },
      { test: "Blood Sugar (F)", value: "92", unit: "mg/dL", range: "70–110" },
    ],
  };

  return (
    <div className="container py-4">

      {/* BACK */}
      <button
        onClick={() => navigate("/patient/upload")}
        className="btn btn-link mb-3"
      >
        ← Back to Uploads
      </button>

      <div className="row g-4">

        {/* LEFT MAIN */}
        <div className="col-lg-8">

          {/* HEADER */}
          <div className="bg-white rounded-4 shadow-sm p-4 mb-4">

            <h4 className="fw-bold mb-1">
              {ledger.hospital}
            </h4>

            <div className="d-flex gap-2 mb-3">
              <span className="badge bg-primary-subtle text-primary">
                {ledger.title}
              </span>

              <span className="badge bg-secondary-subtle">
                {ledger.type}
              </span>
            </div>

            <div className="row small text-muted">

              <div className="col-md-4">
                <strong>Report Date:</strong> {ledger.date}
              </div>

              <div className="col-md-4">
                <strong>Uploaded:</strong> {ledger.uploaded}
              </div>

            </div>

          </div>

          {/* TABLE */}
          <div className="bg-white rounded-4 shadow-sm p-4">

            <table className="table table-borderless align-middle">

              <thead className="small text-muted border-bottom">
                <tr>
                  <th>Test</th>
                  <th>Value</th>
                  <th>Unit</th>
                  <th>Normal Range</th>
                </tr>
              </thead>

              <tbody>

                {ledger.rows.map((row, i) => (
                  <tr key={i}>
                    <td className="fw-medium">
                      {row.test}
                    </td>
                    <td>{row.value}</td>
                    <td>{row.unit}</td>
                    <td>{row.range}</td>
                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* RIGHT PANEL */}
        <div className="col-lg-4">

          <div className="bg-white rounded-4 shadow-sm p-4 mb-4">

            <h6 className="fw-semibold mb-3">
              Document Details
            </h6>

            <div className="small mb-2">
              <strong>Hospital:</strong> {ledger.hospital}
            </div>

            <div className="small mb-2">
              <strong>Type:</strong> {ledger.type}
            </div>

            <div className="small mb-2">
              <strong>Date:</strong> {ledger.date}
            </div>

          </div>

          {/* FILES */}
          <div className="bg-white rounded-4 shadow-sm p-4 mb-4">

            <h6 className="fw-semibold mb-3">
              Files
            </h6>

            {ledger.files.map((f, i) => (
              <div
                key={i}
                className="border rounded-3 px-3 py-2 mb-2 d-flex justify-content-between align-items-center"
              >
                <div>
                  <div className="fw-medium small">
                    {f.name}
                  </div>
                  <div className="text-muted small">
                    {f.size}
                  </div>
                </div>

                <button
                  onClick={() =>
                    alert(`Downloading ${f.name}`)
                  }
                  className="btn btn-sm btn-outline-primary"
                >
                  Download
                </button>

              </div>
            ))}

          </div>

          {/* ACTIONS */}
          <div className="bg-primary-subtle rounded-4 p-4">

            <div className="d-grid gap-2">

              <button
                onClick={() => alert("Share ledger")}
                className="btn btn-outline-primary"
              >
                Share
              </button>

              <button
                onClick={() => window.print()}
                className="btn btn-brand"
              >
                Print Report
              </button>

              <button
                onClick={() => {
                  if (confirm("Delete this document?")) {
                    navigate("/patient/upload");
                  }
                }}
                className="btn btn-outline-danger"
              >
                Delete
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
