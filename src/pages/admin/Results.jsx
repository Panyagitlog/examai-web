```jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Exam() {
  const navigate = useNavigate();

  const questions =
    JSON.parse(localStorage.getItem("questions")) || [];

  const exam =
    JSON.parse(localStorage.getItem("exams"))?.[0];

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [answers, setAnswers] = useState(() => {
    return (
      JSON.parse(localStorage.getItem("examAnswers")) ||
      {}
    );
  });

  const [timeLeft, setTimeLeft] = useState(
    Number(exam?.duration || 10) * 60
  );

  const [violations, setViolations] = useState(0);

  const submitExam = () => {
    let score = 0;

    questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        score++;
      }
    });

    const result = {
      id: Date.now(),
      score,
      total: questions.length,
      submittedAt: new Date().toLocaleString(),
      violations,
    };

    localStorage.setItem(
      "lastResult",
      JSON.stringify(result)
    );

    const history =
      JSON.parse(
        localStorage.getItem("resultHistory")
      ) || [];

    history.push(result);

    localStorage.setItem(
      "resultHistory",
      JSON.stringify(history)
    );

    localStorage.removeItem("examAnswers");

    navigate("/result");
  };

  useEffect(() => {
    if (timeLeft === 0) {
      submitExam();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  useEffect(() => {
    const enterFullscreen = async () => {
      try {
        await document.documentElement.requestFullscreen();
      } catch (err) {
        console.log(err);
      }
    };

    enterFullscreen();
  }, []);

  useEffect(() => {
    const handleFullscreen = () => {
      if (!document.fullscreenElement) {
        alert("Fullscreen Exit Detected");

        setViolations((prev) => {
          const count = prev + 1;

          if (count >= 3) {
            alert(
              "3 Violations Detected. Exam Submitted."
            );

            submitExam();
          }

          return count;
        });
      }
    };

    document.addEventListener(
      "fullscreenchange",
      handleFullscreen
    );

    return () =>
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreen
      );
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        alert("Tab Switching Detected");

        setViolations((prev) => {
          const count = prev + 1;

          if (count >= 3) {
            alert(
              "3 Violations Detected. Exam Submitted."
            );

            submitExam();
          }

          return count;
        });
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () =>
      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );
  }, []);

  useEffect(() => {
    const disableRightClick = (e) => {
      e.preventDefault();
    };

    document.addEventListener(
      "contextmenu",
      disableRightClick
    );

    return () =>
      document.removeEventListener(
        "contextmenu",
        disableRightClick
      );
  }, []);

  if (questions.length === 0) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>No Questions Found</h2>
      </div>
    );
  }

  const q = questions[currentQuestion];

  const handleAnswer = (answer) => {
    const updatedAnswers = {
      ...answers,
      [currentQuestion]: answer,
    };

    setAnswers(updatedAnswers);

    localStorage.setItem(
      "examAnswers",
      JSON.stringify(updatedAnswers)
    );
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
        maxWidth: "900px",
        margin: "40px auto",
        padding: "20px",
        background: "#fff",
        borderRadius: "12px",
        boxShadow:
          "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <div
        style={{
          background:
            timeLeft <= 60
              ? "#dc2626"
              : "#ef4444",
          color: "white",
          padding: "12px",
          borderRadius: "8px",
          marginBottom: "20px",
          fontWeight: "bold",
          textAlign: "center",
          fontSize: "18px",
        }}
      >
        Time Left :
        {" "}
        {Math.floor(timeLeft / 60)}
        :
        {(timeLeft % 60)
          .toString()
          .padStart(2, "0")}
      </div>

      <div
        style={{
          marginBottom: "15px",
          color: "#dc2626",
          fontWeight: "bold",
        }}
      >
        Violations : {violations}
      </div>

      <h2>
        Question {currentQuestion + 1}
        {" "}of{" "}
        {questions.length}
      </h2>

      <h3>{q.question}</h3>

      {[
        q.optionA,
        q.optionB,
        q.optionC,
        q.optionD,
      ].map((option) => (
        <div
          key={option}
          style={{
            marginBottom: "12px",
          }}
        >
          <label>
            <input
              type="radio"
              name="answer"
              checked={
                answers[currentQuestion] ===
                option
              }
              onChange={() =>
                handleAnswer(option)
              }
            />
            {" "}
            {option}
          </label>
        </div>
      ))}

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={previousQuestion}
        >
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
            padding: "10px 15px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Submit Exam
        </button>
      </div>
    </div>
  );
}
```
