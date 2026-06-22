import { useState, useEffect } from "react";

export default function Exam() {
  const questions =
    JSON.parse(localStorage.getItem("questions")) || [];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(60 * 10); // 10 minutes

  const submitExam = () => {
    let score = 0;

    questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        score++;
      }
    });

    localStorage.setItem(
      "lastResult",
      JSON.stringify({
        score,
        total: questions.length,
      })
    );

    alert(
      `Exam Submitted\n\nScore: ${score}/${questions.length}`
    );
  };

  useEffect(() => {
    if (timeLeft <= 0) {
      submitExam();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  if (questions.length === 0) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>No Questions Found</h2>
      </div>
    );
  }

  const q = questions[currentQuestion];

  const handleAnswer = (answer) => {
    setAnswers({
      ...answers,
      [currentQuestion]: answer,
    });
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        padding: "20px",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      {/* Timer */}

      <div
        style={{
          background: "#ef4444",
          color: "white",
          padding: "10px",
          borderRadius: "8px",
          marginBottom: "20px",
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        Time Left: {Math.floor(timeLeft / 60)}:
        {(timeLeft % 60)
          .toString()
          .padStart(2, "0")}
      </div>

      <h2>
        Question {currentQuestion + 1} of{" "}
        {questions.length}
      </h2>

      <h3>{q.question}</h3>

      {[q.optionA, q.optionB, q.optionC, q.optionD].map(
        (option) => (
          <div
            key={option}
            style={{ marginBottom: "10px" }}
          >
            <label>
              <input
                type="radio"
                name="answer"
                checked={
                  answers[currentQuestion] === option
                }
                onChange={() =>
                  handleAnswer(option)
                }
              />{" "}
              {option}
            </label>
          </div>
        )
      )}

      <div style={{ marginTop: "20px" }}>
        <button onClick={previousQuestion}>
          Previous
        </button>

        <button
          onClick={nextQuestion}
          style={{ marginLeft: "10px" }}
        >
          Next
        </button>

        <button
          onClick={submitExam}
          style={{
            marginLeft: "10px",
            background: "green",
            color: "white",
            border: "none",
            padding: "8px 15px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Submit Exam
        </button>
      </div>
    </div>
  );
}