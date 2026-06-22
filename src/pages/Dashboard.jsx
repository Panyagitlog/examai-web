import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "30px" }}>
      <h1>Student Dashboard</h1>

      <p>Welcome to Online Examination System</p>

      <button onClick={() => navigate("/exam")}>
        Start Exam
      </button>
    </div>
  );
}