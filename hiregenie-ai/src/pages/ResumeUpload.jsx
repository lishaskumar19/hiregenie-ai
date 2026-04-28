import { useState } from "react";
import { analyzeResume } from "../gemini";

function ResumeUpload() {
  const [result, setResult] = useState("");

  const handleAnalyze = async () => {
  setResult(
    "ATS Score: 85% | Missing Keywords: React, Node.js | Suggestion: Add more project details and technical skills."
  );
};

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ color: "#4F46E5" }}>Upload Your Resume</h1>

      <input type="file" style={{ margin: "20px" }} />

      <br />

      <select style={{ padding: "10px", margin: "10px" }}>
        <option>Select Job Role</option>
        <option>Frontend Developer</option>
        <option>Backend Developer</option>
        <option>AI/ML Engineer</option>
      </select>

      <br />

      <button
        onClick={handleAnalyze}
        style={{
          padding: "12px 25px",
          marginTop: "20px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#4F46E5",
          color: "white",
        }}
      >
        Analyze Resume
      </button>

      <p style={{ marginTop: "30px", width: "70%", marginInline: "auto" }}>
        {result}
      </p>
    </div>
  );
}

export default ResumeUpload;