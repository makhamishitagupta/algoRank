import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Dashboard from "./pages/Dashboard/Dashboard";
import Problems from "./pages/Problems/Problem";
import ProblemPage from "./pages/Problems/ProblemPage"; // 👈 new detailed page
import Leaderboard from "./pages/Leaderboard/Leaderboard";
import Profile from "./pages/profile/Profile";
import Login from "./pages/auth/Auth";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/problems" element={<Problems />} />
        {/* 👇 dynamic route for each problem */}
        <Route path="/problems/:id" element={<ProblemPage />} /> 
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/auth" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
