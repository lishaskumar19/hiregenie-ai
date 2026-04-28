import { useNavigate } from "react-router-dom";
function Landing() {
    const navigate = useNavigate();
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ fontSize: "50px", color: "#4F46E5" }}>
        HireGenie AI
      </h1>

      <p style={{ fontSize: "22px", marginBottom: "30px" }}>
        Your AI-powered Interview Coach
      </p>

      <button
       onClick={() => navigate("/interview")}
        style={{
          padding: "12px 25px",
          margin: "10px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#4F46E5",
          color: "white",
          cursor: "pointer",
        }}
      >
        Start Interview
      </button>

      <button
      onClick={() => navigate("/resume")}
        style={{
          padding: "12px 25px",
          margin: "10px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#111827",
          color: "white",
          cursor: "pointer",
        }}
      >
        Analyze Resume
      </button>
    </div>
  );
}

export default Landing;