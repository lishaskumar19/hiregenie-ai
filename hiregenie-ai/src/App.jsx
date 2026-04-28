import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import ResumeUpload from "./pages/ResumeUpload";
import Interview from "./pages/Interview";
import Report from "./pages/Report";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/resume" element={<ResumeUpload />} />
      <Route path="/interview" element={<Interview />} />
      <Route path="/report" element={<Report />} />
    </Routes>
  );
}

export default App;