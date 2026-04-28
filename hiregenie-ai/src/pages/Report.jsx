function Report() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "80px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ color: "#4F46E5" }}>Interview Feedback Report</h1>

      <div
        style={{
          margin: "30px auto",
          width: "60%",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2>Confidence Score: 78%</h2>
        <h2>Communication Score: 82%</h2>
        <h2>Technical Score: 70%</h2>
      </div>

      <p>Tip: Improve eye contact and speak confidently.</p>
    </div>
  );
}

export default Report;