import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "40px",
      }}
    >
      <h1 style={{ fontSize: "32px", marginBottom: "30px" }}>
        Admin Dashboard
      </h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <Link to="/admin/create-exam">
          <button
            style={{
              padding: "15px 25px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            Create Exam
          </button>
        </Link>

        <Link to="/admin/questions">
          <button
            style={{
              padding: "15px 25px",
              background: "#16a34a",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            Manage Questions
          </button>
        </Link>

        <Link to="/admin/results">
          <button
            style={{
              padding: "15px 25px",
              background: "#9333ea",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            View Results
          </button>
        </Link>
        <Link to="/admin/exams">
          <button>View Exams</button>
        </Link>
      </div>
    </div>
  );
}
