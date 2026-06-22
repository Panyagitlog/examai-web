import { useNavigate } from "react-router-dom";

export default function Exam() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "30px" }}>
      <h1>Sample Exam</h1>

      <h3>What is React?</h3>

      <div>
        <input type="radio" name="q1" /> Library
      </div>

      <div>
        <input type="radio" name="q1" /> Database
      </div>

      <div>
        <input type="radio" name="q1" /> Operating System
      </div>

      <br />

      <button onClick={() => navigate("/result")}>
        Submit Exam
      </button>
    </div>
  );
}