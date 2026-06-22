import { useState } from "react";

export default function CreateExam() {
  const [exam, setExam] = useState({
    title: "",
    duration: "",
    totalMarks: "",
  });

  const handleChange = (e) => {
    setExam({
      ...exam,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    if (
      !exam.title ||
      !exam.duration ||
      !exam.totalMarks
    ) {
      alert("Please fill all fields");
      return;
    }

    const exams =
      JSON.parse(localStorage.getItem("exams")) || [];

    const newExam = {
      id: Date.now(),
      title: exam.title,
      duration: exam.duration,
      totalMarks: exam.totalMarks,
      createdAt: new Date().toLocaleString(),
    };

    exams.push(newExam);

    localStorage.setItem(
      "exams",
      JSON.stringify(exams)
    );

    alert("Exam Created Successfully");

    setExam({
      title: "",
      duration: "",
      totalMarks: "",
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "500px",
          margin: "auto",
          background: "#ffffff",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            marginBottom: "25px",
            textAlign: "center",
          }}
        >
          Create Exam
        </h1>

        <label>Exam Name</label>

        <input
          type="text"
          name="title"
          placeholder="Enter Exam Name"
          value={exam.title}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "8px",
            marginBottom: "15px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            boxSizing: "border-box",
          }}
        />

        <label>Duration (Minutes)</label>

        <input
          type="number"
          name="duration"
          placeholder="60"
          value={exam.duration}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "8px",
            marginBottom: "15px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            boxSizing: "border-box",
          }}
        />

        <label>Total Marks</label>

        <input
          type="number"
          name="totalMarks"
          placeholder="100"
          value={exam.totalMarks}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "8px",
            marginBottom: "20px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={handleSave}
          style={{
            width: "100%",
            padding: "14px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          Save Exam
        </button>
      </div>
    </div>
  );
}