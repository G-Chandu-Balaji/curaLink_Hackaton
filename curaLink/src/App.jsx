import { Routes, Route } from "react-router-dom";
import "./App.css";
import LandingPage from "./pages/Home";
import PatientProfileSetup from "./pages/patient/onboarding";
import Experts from "./pages/patient/Experts";
import Favorites from "./pages/patient/favourites";
import Forums from "./pages/patient/forms";
import Publications from "./pages/patient/publications";
import ClinicalTrials from "./pages/patient/clinicalTrials";
import PatientDashboardLayout from "./pages/patient/dashboardlayout";
import PatientDashboard from "./pages/patient/dashboard";
import Profile from "./pages/patient/profile";
import ForumDetails from "./pages/patient/forumdetails";
import ResearcherSetup from "./pages/Researcher/onboard";
import ResearcherDashboard from "./pages/Researcher/dashboard";
import Collaborators from "./pages/Researcher/collaborators";
import ResearcherForums from "./pages/Researcher/forms";
import ResearcherFavorites from "./pages/Researcher/favourite";
import ResearcherLayout from "./pages/Researcher/Layout";
import ResearcherClinicalTrials from "./pages/Researcher/clinicalTrials";
import TrialTracker from "./components/manageTrials";
import Reasearcherpublications from "./pages/Researcher/publications";
import HealthExperts from "./pages/patient/Experts";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/patient/onboarding" element={<PatientProfileSetup />} />

      <Route path="/patient/dashboard" element={<PatientDashboardLayout />}>
        <Route index element={<PatientDashboard />} />
        <Route path="experts" element={<HealthExperts />} />
        <Route path="trials" element={<ClinicalTrials />} />
        <Route path="publications" element={<Publications />} />
        <Route path="forums" element={<Forums />} />
        <Route path="forums/:id" element={<ForumDetails />} />

        <Route path="favorites" element={<Favorites />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="/researcher/onboarding" element={<ResearcherSetup />} />
      <Route path="/researcher" element={<ResearcherLayout />}>
        <Route path="dashboard" element={<ResearcherDashboard />} />
        <Route path="collaborators" element={<Collaborators />} />
        <Route path="publications" element={<Reasearcherpublications />} />

        <Route path="trials" element={<ResearcherClinicalTrials />} />
        <Route path="forums" element={<ResearcherForums />} />
        <Route path="favorites" element={<ResearcherFavorites />} />
      </Route>
    </Routes>
  );
}
