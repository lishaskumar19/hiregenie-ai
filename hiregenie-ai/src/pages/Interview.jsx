import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Interview() {
  const navigate = useNavigate();

  const questions = [
    "Tell me about yourself.",
    "What are your strengths?",
    "Why should we hire you?",
    "Explain one of your projects.",
  ];

  const [index, setIndex] = useState(0);
  const [recording, setRecording] = useState(false);

  const nextQuestion = () => {
    if (index < questions.length - 1) {
      setIndex(index + 1);
    } else {
      navigate("/report");
    }
  };

  const recordAnswer = () => {
    setRecording(!recording);
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ color: "#4F46E5" }}>Mock Interview</h1>

      <div
        style={{
          margin: "30px auto",
          width: "60%",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2>{questions[index]}</h2>
      </div>

      <button
        onClick={recordAnswer}
        style={{
          padding: "12px 25px",
          margin: "10px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#4F46E5",
          color: "white",
        }}
      >
        {recording ? "Stop Recording" : "Record Answer"}
      </button>

      <button
        onClick={nextQuestion}
        style={{
          padding: "12px 25px",
          margin: "10px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#111827",
          color: "white",
        }}
      >
        Next Question
      </button>

      <button
        onClick={() => navigate("/report")}
        style={{
          padding: "12px 25px",
          margin: "10px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#111827",
          color: "white",
        }}
      >
        View Report
      </button>
    </div>
  );
}

export default Interview;