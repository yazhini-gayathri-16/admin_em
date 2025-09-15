import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

// Admin Pages
import AdminDashboard from "./pages/Admin/AdminDashboard";
import Events from "./pages/Admin/Events";
import ManageForms from "./pages/Admin/ManageForms";
import ManageEvaluation from "./pages/Admin/ManageEvaluation";
import AssignJury from "./pages/Admin/AssignJury";
import Analytics from "./pages/Admin/Analytics";
import Registrations from "./pages/Admin/Analytics/Registrations";
import Results from "./pages/Admin/Analytics/Results";
import Leaderboard from "./pages/Admin/Analytics/Leaderboard";
import AddNextRound from "./pages/Admin/Analytics/AddNextRound";
import CollectFeedback from "./pages/Admin/Analytics/CollectFeedback";

// Master Pages
import MasterDashboard from "./pages/Master/MasterDashboard";

// Jury Pages
import JuryDashboard from "./pages/Jury/JuryDashboard";

// Student Pages
import StudentDashboard from "./pages/Students/StudentDashboard";
import Home from "./pages/Home";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Default route */}
          <Route path="/" element={<Home />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/events" element={<Events />} />
          <Route path="/admin/forms" element={<ManageForms />} />
          <Route path="/admin/evaluation" element={<ManageEvaluation />} />
          <Route path="/admin/jury" element={<AssignJury />} />
          <Route path="/admin/analytics" element={<Analytics />} />
          <Route path="/admin/analytics/registrations" element={<Registrations />} />
          <Route path="/admin/analytics/results" element={<Results />} />
          <Route path="/admin/analytics/leaderboard" element={<Leaderboard />} />
          <Route path="/admin/analytics/add-next-round" element={<AddNextRound />} />
          <Route path="/admin/analytics/collect-feedback" element={<CollectFeedback />} />

          {/* Master Routes */}
          <Route path="/master/dashboard" element={<MasterDashboard />} />

          {/* Jury Routes */}
          <Route path="/jury/dashboard" element={<JuryDashboard />} />

          {/* Student Routes */}
          <Route path="/students/dashboard" element={<StudentDashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;