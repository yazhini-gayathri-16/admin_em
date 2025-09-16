import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import { ProjectProvider } from "./context/ProjectContext";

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
    <ProjectProvider>
      <Router>
        <Routes>
          {/* Default route */}
          <Route path="/" element={
            <Layout>
              <Home />
            </Layout>
          } />

          {/* Admin Routes - no Layout wrapper, AdminDashboard has its own layout */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/events" element={
            <Layout>
              <Events />
            </Layout>
          } />
          <Route path="/admin/forms" element={
            <Layout>
              <ManageForms />
            </Layout>
          } />
          <Route path="/admin/evaluation" element={
            <Layout>
              <ManageEvaluation />
            </Layout>
          } />
          <Route path="/admin/jury" element={
            <Layout>
              <AssignJury />
            </Layout>
          } />
          <Route path="/admin/analytics" element={
            <Layout>
              <Analytics />
            </Layout>
          } />
          <Route path="/admin/analytics/registrations" element={
            <Layout>
              <Registrations />
            </Layout>
          } />
          <Route path="/admin/analytics/results" element={
            <Layout>
              <Results />
            </Layout>
          } />
          <Route path="/admin/analytics/leaderboard" element={
            <Layout>
              <Leaderboard />
            </Layout>
          } />
          <Route path="/admin/analytics/add-next-round" element={
            <Layout>
              <AddNextRound />
            </Layout>
          } />
          <Route path="/admin/analytics/collect-feedback" element={
            <Layout>
              <CollectFeedback />
            </Layout>
          } />

          {/* Master Routes - no Layout wrapper, MasterDashboard has its own layout */}
          <Route path="/master/dashboard" element={<MasterDashboard />} />

          {/* Jury Routes */}
          <Route path="/jury/dashboard" element={
            <Layout>
              <JuryDashboard />
            </Layout>
          } />

          {/* Student Routes */}
          <Route path="/students/dashboard" element={
            <Layout>
              <StudentDashboard />
            </Layout>
          } />
        </Routes>
      </Router>
    </ProjectProvider>
  );
}

export default App;