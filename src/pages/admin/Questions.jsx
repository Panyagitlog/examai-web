import { useState } from "react";

export default function Questions() {
  const [question, setQuestion] = useState({
    question: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswer: "",
  });

  const handleChange = (e) => {
    setQuestion({
      ...question,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    const questions =
      JSON.parse(localStorage.getItem("questions")) || [];

    questions.push({
      id: Date.now(),
      ...question,
    });

    localStorage.setItem(
      "questions",
      JSON.stringify(questions)
    );

    alert("Question Saved");

    setQuestion({
      question: "",
      optionA: "",
      optionB: "",
      optionC: "",
      optionD: "",
      correctAnswer: "",
    });
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "30px auto",
        padding: "20px",
      }}
    >
      <h1>Add Question</h1>

      <input
        name="question"
        placeholder="Question"
        value={question.question}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        name="optionA"
        placeholder="Option A"
        value={question.optionA}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        name="optionB"
        placeholder="Option B"
        value={question.optionB}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        name="optionC"
        placeholder="Option C"
        value={question.optionC}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        name="optionD"
        placeholder="Option D"
        value={question.optionD}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        name="correctAnswer"
        placeholder="Correct Answer"
        value={question.correctAnswer}
        onChange={handleChange}
        style={inputStyle}
      />

      <button
        onClick={handleSave}
        style={{
          width: "100%",
          padding: "12px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Save Question
      </button>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  boxSizing: "border-box",
};